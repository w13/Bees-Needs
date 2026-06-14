import {
	env,
	createExecutionContext,
	waitOnExecutionContext,
	SELF,
} from "cloudflare:test";
import { describe, it, expect } from "vitest";
import worker from "../src/index";

const IncomingRequest = Request<unknown, IncomingRequestCfProperties>;

describe("Bees Needs worker", () => {
	it("returns health check", async () => {
		const request = new IncomingRequest("http://example.com/api/health");
		const ctx = createExecutionContext();
		const response = await worker.fetch(request, env, ctx);
		await waitOnExecutionContext(ctx);
		const body = await response.json();
		expect(body).toEqual({ status: "ok", service: "bees-needs", storage: "d1" });
	});

	it("returns seasonal prompts", async () => {
		const response = await SELF.fetch("https://example.com/api/prompts?month=4");
		const prompts = await response.json();
		expect(Array.isArray(prompts)).toBe(true);
		expect(prompts.length).toBeGreaterThan(0);
		expect(prompts[0]).toHaveProperty("playbookId");
	});

	it("returns analytics metrics", async () => {
		await SELF.fetch("https://example.com/api/plan", {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				tasks: [
					{ siteId: "rooftop-downtown", playbookId: "routine-inspection", variables: {} },
					{ siteId: "community-garden", playbookId: "honey-harvest", variables: { frameCount: 9 } },
				],
			}),
		});

		const response = await SELF.fetch("https://example.com/api/analytics");
		const analytics = await response.json();
		expect(analytics.kpis.totalPlannedVisits).toBeGreaterThan(0);
		expect(analytics.siteVisits.length).toBeGreaterThan(0);
		expect(analytics.playbookUsage.length).toBeGreaterThan(0);
		expect(analytics.dailyActivity).toHaveLength(14);
		expect(analytics.dayOfWeek).toHaveLength(7);
		expect(typeof analytics.overdueTreatments).toBe("number");
		expect(typeof analytics.harvestTotalLbs).toBe("number");
		expect(Array.isArray(analytics.harvestBySite)).toBe(true);
	});

	it("loads sites from D1", async () => {
		const response = await SELF.fetch("https://example.com/api/sites");
		const sites = await response.json();
		expect(sites.length).toBe(3);
		expect(sites[0].id).toBe("rooftop-downtown");
	});

	it("returns weather for a site with stored coordinates", async () => {
		const response = await SELF.fetch("https://example.com/api/weather?siteId=rooftop-downtown");
		expect(response.ok).toBe(true);
		const forecast = await response.json();
		expect(forecast.siteId).toBe("rooftop-downtown");
		expect(forecast.summary).toMatch(/°/);
		expect(["ok", "caution", "bad"]).toContain(forecast.warning);
	});

	it("builds geocode query fallbacks for street-only addresses", async () => {
		const { geocodeQueries } = await import("../src/engine/weather");
		const queries = geocodeQueries("142 Market St, Rooftop Level 8");
		expect(queries).toContain("142 Market St, Rooftop Level 8");
		expect(queries.some((q) => q.includes("Calgary"))).toBe(true);
	});

	it("skips Calgary suffix when address already includes the city", async () => {
		const { geocodeQueries } = await import("../src/engine/weather");
		const queries = geocodeQueries("100 8 Ave SW, Calgary, AB");
		expect(queries).toEqual(["100 8 Ave SW, Calgary, AB"]);
	});

	it("persists day plans", async () => {
		const tasks = [{ siteId: "rooftop-downtown", playbookId: "routine-inspection", variables: {} }];
		await SELF.fetch("https://example.com/api/plan", {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ tasks }),
		});
		const response = await SELF.fetch("https://example.com/api/plan");
		const plan = await response.json();
		expect(plan.tasks).toHaveLength(1);
		expect(plan.tasks[0].playbookId).toBe("routine-inspection");
	});

	it("calculates gear for a split install", async () => {
		const response = await SELF.fetch("https://example.com/api/calculate", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				playbookId: "split-install",
				siteId: "rooftop-downtown",
			}),
		});
		const result = await response.json();
		expect(result.playbookName).toBe("Split Install");
		expect(result.gear.some((g: { id: string }) => g.id === "queen-cage")).toBe(true);
	});

	it("updates hive configuration with queen fields", async () => {
		const response = await SELF.fetch("https://example.com/api/sites/rooftop-downtown/hives/0", {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				deepBroodBoxes: 3,
				honeySupers: 2,
				framesPerBox: 10,
				queenYear: 2024,
				queenMark: "blue",
				queenNotes: "Italian",
			}),
		});
		const site = await response.json();
		expect(site.hives[0].deepBroodBoxes).toBe(3);
		expect(site.hives[0].honeySupers).toBe(2);
		expect(site.hives[0].queenYear).toBe(2024);
		expect(site.hives[0].queenMark).toBe("blue");
	});

	it("creates and lists inspections", async () => {
		const created = await SELF.fetch("https://example.com/api/inspections", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				siteId: "rooftop-downtown",
				hiveIndex: 0,
				observations: {
					queenSeen: true,
					broodPattern: "solid",
					temperament: "calm",
					mites: "low",
					honeyStores: "adequate",
					population: "strong",
				},
				notes: "Healthy colony",
			}),
		});
		expect(created.status).toBe(201);
		const inspection = await created.json();
		expect(inspection.id).toBeTruthy();
		expect(inspection.queenSeen).toBe(true);
		expect(inspection.observations.mites).toBe("low");

		const list = await (await SELF.fetch("https://example.com/api/inspections?siteId=rooftop-downtown&hiveIndex=0")).json();
		expect(list.some((i: { id: string }) => i.id === inspection.id)).toBe(true);
	});

	it("returns inspection field catalog", async () => {
		const response = await SELF.fetch("https://example.com/api/inspection-fields");
		expect(response.status).toBe(200);
		const categories = await response.json();
		expect(categories.length).toBeGreaterThan(4);
		const fieldCount = categories.reduce(
			(sum: number, cat: { fields: unknown[] }) => sum + cat.fields.length,
			0,
		);
		expect(fieldCount).toBeGreaterThan(25);
	});

	it("rejects invalid inspection observations", async () => {
		const response = await SELF.fetch("https://example.com/api/inspections", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				siteId: "rooftop-downtown",
				hiveIndex: 0,
				observations: { broodPattern: "not-a-pattern" },
			}),
		});
		expect(response.status).toBe(400);
	});

	it("creates treatments with next due date", async () => {
		const response = await SELF.fetch("https://example.com/api/treatments", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				siteId: "rooftop-downtown",
				hiveIndex: 0,
				product: "apivar",
				appliedAt: "2026-01-01",
			}),
		});
		const treatment = await response.json();
		expect(treatment.nextDueAt).toBeTruthy();
	});

	it("logs harvest yields", async () => {
		const response = await SELF.fetch("https://example.com/api/harvests", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				siteId: "rooftop-downtown",
				hiveIndex: 0,
				frameCount: 9,
				weightLbs: 42,
			}),
		});
		expect(response.status).toBe(201);
		const harvest = await response.json();
		expect(harvest.frameCount).toBe(9);
		expect(harvest.weightLbs).toBe(42);
	});

	it("returns inventory with seed data", async () => {
		const inventory = await (await SELF.fetch("https://example.com/api/inventory")).json();
		expect(inventory.length).toBeGreaterThan(0);
		expect(inventory.some((i: { gearId: string }) => i.gearId === "hive-tool")).toBe(true);
	});

	it("builds manifest with shortage warnings", async () => {
		await SELF.fetch("https://example.com/api/inventory/hive-tool", {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ quantity: 0, parLevel: 1 }),
		});

		const response = await SELF.fetch("https://example.com/api/manifest", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				tasks: [{ siteId: "rooftop-downtown", playbookId: "routine-inspection" }],
			}),
		});
		const manifest = await response.json();
		expect(manifest.truckLoadingList.length).toBeGreaterThan(0);
		expect(manifest.shortages?.some((s: { gearId: string }) => s.gearId === "hive-tool")).toBe(true);
	});

	it("optimizes route order", async () => {
		await SELF.fetch("https://example.com/api/plan", {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				tasks: [
					{ siteId: "rooftop-downtown", playbookId: "routine-inspection" },
					{ siteId: "community-garden", playbookId: "routine-inspection" },
				],
			}),
		});

		const response = await SELF.fetch("https://example.com/api/plan/optimize", { method: "POST" });
		const result = await response.json();
		expect(result.tasks).toHaveLength(2);
	});

	it("builds and persists a daily manifest", async () => {
		const response = await SELF.fetch("https://example.com/api/manifest", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				tasks: [
					{ siteId: "rooftop-downtown", playbookId: "routine-inspection" },
					{ siteId: "community-garden", playbookId: "mite-treatment", variables: { hiveCount: 1 } },
				],
			}),
		});
		const manifest = await response.json();
		expect(manifest.truckLoadingList.length).toBeGreaterThan(0);
		expect(manifest.perSite).toHaveLength(2);
		expect(manifest.id).toBeTruthy();
		expect(manifest.generatedAt).toBeTruthy();

		const list = await (await SELF.fetch("https://example.com/api/manifests")).json();
		expect(list.some((m: { id: string }) => m.id === manifest.id)).toBe(true);

		const stored = await (await SELF.fetch(`https://example.com/api/manifests/${manifest.id}`)).json();
		expect(stored.perSite).toHaveLength(2);
	});

	it("posts and lists global and site chat messages", async () => {
		const globalPost = await SELF.fetch("https://example.com/api/chat", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ authorName: "Alex", body: "Team standup at 9?" }),
		});
		expect(globalPost.status).toBe(201);
		const globalMsg = await globalPost.json();
		expect(globalMsg.siteId).toBeNull();
		expect(globalMsg.authorName).toBe("Alex");

		const sitePost = await SELF.fetch("https://example.com/api/chat", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				siteId: "rooftop-downtown",
				authorName: "Sam",
				body: "Gate code changed",
			}),
		});
		expect(sitePost.status).toBe(201);
		const siteMsg = await sitePost.json();
		expect(siteMsg.siteId).toBe("rooftop-downtown");
		expect(siteMsg.siteName).toBeTruthy();

		const globalList = await (await SELF.fetch("https://example.com/api/chat")).json();
		expect(globalList.some((m: { id: string }) => m.id === globalMsg.id)).toBe(true);
		expect(globalList.some((m: { id: string }) => m.id === siteMsg.id)).toBe(false);

		const siteList = await (
			await SELF.fetch("https://example.com/api/chat?siteId=rooftop-downtown")
		).json();
		expect(siteList.some((m: { id: string }) => m.id === siteMsg.id)).toBe(true);
		expect(siteList.some((m: { id: string }) => m.id === globalMsg.id)).toBe(false);
	});
});
