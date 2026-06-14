import { PLAYBOOKS } from "../data/playbooks";
import { INSPECTION_CATEGORIES } from "../data/inspection-points";
import { enrichPrompts, getSeasonalPrompts } from "../data/seasonal-prompts";
import {
	adjustInventory,
	createAttachment,
	createChatMessage,
	createHarvest,
	createInspection,
	createSite,
	createTreatment,
	deleteTreatment,
	getAttachmentMeta,
	getDayPlan,
	getInspection,
	getManifest,
	getSite,
	listAttachments,
	listChatMessages,
	listDueTreatments,
	listHarvests,
	listInspections,
	listInventory,
	listManifests,
	listSites,
	listTreatments,
	saveDayPlan,
	saveManifest,
	todayDate,
	updateHive,
	updateInventoryItem,
} from "../db/queries";
import { getAnalytics } from "../engine/analytics";
import { validateInspection, normalizeInspectionInput } from "../engine/inspections";
import { buildDailyManifest } from "../engine/manifest";
import { optimizeRoute, waypointsUrl, type SiteCoords } from "../engine/route-optimizer";
import { calculateTaskForSite } from "../engine/task-engine";
import { ensureSiteCoords, getSiteWeather } from "../engine/weather";
import type { HiveConfig, SiteTask } from "../types";

const JSON_HEADERS = {
	"Content-Type": "application/json",
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
	"Access-Control-Allow-Headers": "Content-Type",
};

function json(data: unknown, status = 200): Response {
	return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function error(message: string, status = 400): Response {
	return json({ error: message }, status);
}

function planDateFromUrl(url: URL): string {
	return url.searchParams.get("date") ?? todayDate();
}

export async function handleApiRequest(request: Request, pathname: string, env: Env): Promise<Response> {
	if (request.method === "OPTIONS") {
		return new Response(null, { status: 204, headers: JSON_HEADERS });
	}

	if (pathname === "/api/playbooks" && request.method === "GET") {
		return json(PLAYBOOKS);
	}

	if (pathname === "/api/prompts" && request.method === "GET") {
		const url = new URL(request.url);
		const month = Number(url.searchParams.get("month")) || new Date().getMonth() + 1;
		const prompts = enrichPrompts(getSeasonalPrompts(month), PLAYBOOKS);
		return json(prompts);
	}

	if (pathname === "/api/sites" && request.method === "GET") {
		const sites = await listSites(env.DB);
		return json(sites);
	}

	if (pathname === "/api/sites" && request.method === "POST") {
		let body: { name?: string; address?: string; constraints?: string[]; hives?: HiveConfig[] };
		try {
			body = await request.json();
		} catch {
			return error("Invalid JSON body");
		}

		if (!body.name?.trim() || !body.address?.trim()) {
			return error("name and address are required");
		}

		const site = await createSite(env.DB, {
			name: body.name.trim(),
			address: body.address.trim(),
			constraints: body.constraints,
			hives: body.hives,
		});
		return json(site, 201);
	}

	const weatherMatch = pathname.match(/^\/api\/weather$/);
	if (weatherMatch && request.method === "GET") {
		const url = new URL(request.url);
		const siteId = url.searchParams.get("siteId");
		if (!siteId) return error("siteId is required");

		const site = await getSite(env.DB, siteId);
		if (!site) return error("Site not found", 404);

		try {
			const forecast = await getSiteWeather(env.DB, site);
			if (!forecast) return error("Could not geocode site address", 502);
			return json({ siteId, lat: site.lat, lon: site.lon, ...forecast });
		} catch (e) {
			return error(e instanceof Error ? e.message : "Weather unavailable", 502);
		}
	}

	if (pathname === "/api/plan" && request.method === "GET") {
		const url = new URL(request.url);
		const planDate = planDateFromUrl(url);
		const tasks = await getDayPlan(env.DB, planDate);
		return json({ date: planDate, tasks });
	}

	if (pathname === "/api/plan" && request.method === "PUT") {
		const url = new URL(request.url);
		const planDate = planDateFromUrl(url);

		let body: { tasks?: SiteTask[] };
		try {
			body = await request.json();
		} catch {
			return error("Invalid JSON body");
		}

		if (!Array.isArray(body.tasks)) {
			return error("tasks array is required");
		}

		await saveDayPlan(env.DB, planDate, body.tasks);
		return json({ date: planDate, tasks: body.tasks });
	}

	if (pathname === "/api/plan/optimize" && request.method === "POST") {
		const url = new URL(request.url);
		const planDate = planDateFromUrl(url);
		const tasks = await getDayPlan(env.DB, planDate);
		if (tasks.length < 2) {
			return json({ tasks, mapsUrl: "" });
		}

		const sites = await listSites(env.DB);
		const coordsBySite = new Map<string, SiteCoords>();

		for (const site of sites) {
			const coords = await ensureSiteCoords(env.DB, site);
			if (coords) {
				coordsBySite.set(site.id, { siteId: site.id, ...coords });
			}
		}

		const optimized = optimizeRoute(tasks, coordsBySite);
		const mapsUrl = waypointsUrl(sites, optimized);
		return json({ tasks: optimized, mapsUrl });
	}

	if (pathname === "/api/calculate" && request.method === "POST") {
		let body: { playbookId?: string; siteId?: string; variables?: Record<string, number> };
		try {
			body = await request.json();
		} catch {
			return error("Invalid JSON body");
		}

		if (!body.playbookId || !body.siteId) {
			return error("playbookId and siteId are required");
		}

		const site = await getSite(env.DB, body.siteId);
		if (!site) {
			return error(`Unknown site: ${body.siteId}`, 404);
		}

		const result = calculateTaskForSite(body.playbookId, site, body.variables ?? {});
		if ("error" in result) {
			return error(result.error, 404);
		}
		return json(result);
	}

	if (pathname === "/api/manifests" && request.method === "GET") {
		const manifests = await listManifests(env.DB);
		return json(manifests);
	}

	const manifestMatch = pathname.match(/^\/api\/manifests\/([^/]+)$/);
	if (manifestMatch && request.method === "GET") {
		const stored = await getManifest(env.DB, manifestMatch[1]);
		if (!stored) {
			return error("Manifest not found", 404);
		}
		return json(stored);
	}

	if (pathname === "/api/manifest" && request.method === "POST") {
		let body: { tasks?: SiteTask[]; date?: string; deductInventory?: boolean };
		try {
			body = await request.json();
		} catch {
			return error("Invalid JSON body");
		}

		if (!body.tasks?.length) {
			return error("tasks array is required and must not be empty");
		}

		const result = await buildDailyManifest(env.DB, body.tasks, body.date);
		if ("error" in result) {
			return error(result.error, 404);
		}

		const stored = await saveManifest(env.DB, result);

		if (body.deductInventory) {
			for (const item of result.truckLoadingList) {
				await adjustInventory(env.DB, item.id, -item.quantity);
			}
		}

		return json(stored);
	}

	const hiveMatch = pathname.match(/^\/api\/sites\/([^/]+)\/hives\/(\d+)$/);
	if (hiveMatch && request.method === "PUT") {
		const siteId = hiveMatch[1];
		const hiveIndex = Number(hiveMatch[2]);

		let body: Partial<HiveConfig>;
		try {
			body = await request.json();
		} catch {
			return error("Invalid JSON body");
		}

		if (
			typeof body.deepBroodBoxes !== "number" ||
			typeof body.honeySupers !== "number" ||
			typeof body.framesPerBox !== "number"
		) {
			return error("deepBroodBoxes, honeySupers, and framesPerBox are required numbers");
		}

		const site = await updateHive(env.DB, siteId, hiveIndex, {
			deepBroodBoxes: body.deepBroodBoxes,
			honeySupers: body.honeySupers,
			framesPerBox: body.framesPerBox,
			queenYear: body.queenYear ?? null,
			queenMark: body.queenMark ?? null,
			queenNotes: body.queenNotes ?? null,
		});

		if (!site) {
			return error("Site or hive not found", 404);
		}

		return json(site);
	}

	if (pathname === "/api/inspection-fields" && request.method === "GET") {
		return json(INSPECTION_CATEGORIES);
	}

	if (pathname === "/api/inspections" && request.method === "GET") {
		const url = new URL(request.url);
		const siteId = url.searchParams.get("siteId") ?? undefined;
		const hiveIndexParam = url.searchParams.get("hiveIndex");
		const hiveIndex = hiveIndexParam !== null ? Number(hiveIndexParam) : undefined;
		const limit = Number(url.searchParams.get("limit")) || 20;

		const inspections = await listInspections(env.DB, { siteId, hiveIndex, limit });
		return json(inspections);
	}

	if (pathname === "/api/inspections" && request.method === "POST") {
		let body: {
			siteId?: string;
			hiveIndex?: number;
			inspectedAt?: string;
			queenSeen?: boolean;
			broodPattern?: string | null;
			temperament?: string | null;
			observations?: Record<string, boolean | string | number | null>;
			notes?: string | null;
			planDate?: string | null;
		};
		try {
			body = await request.json();
		} catch {
			return error("Invalid JSON body");
		}

		const validationError = validateInspection({
			siteId: body.siteId ?? "",
			hiveIndex: body.hiveIndex ?? -1,
			queenSeen: body.queenSeen,
			broodPattern: body.broodPattern,
			temperament: body.temperament,
			observations: body.observations,
		});
		if (validationError) return error(validationError);

		const normalized = normalizeInspectionInput({
			siteId: body.siteId ?? "",
			hiveIndex: body.hiveIndex ?? -1,
			queenSeen: body.queenSeen,
			broodPattern: body.broodPattern,
			temperament: body.temperament,
			observations: body.observations,
		});

		const inspection = await createInspection(env.DB, {
			siteId: body.siteId!,
			hiveIndex: body.hiveIndex!,
			inspectedAt: body.inspectedAt ?? new Date().toISOString(),
			queenSeen: normalized.queenSeen,
			broodPattern: normalized.broodPattern,
			temperament: normalized.temperament,
			observations: normalized.observations,
			notes: body.notes,
			planDate: body.planDate,
		});

		return json(inspection, 201);
	}

	const inspectionMatch = pathname.match(/^\/api\/inspections\/([^/]+)$/);
	if (inspectionMatch && request.method === "GET") {
		const inspection = await getInspection(env.DB, inspectionMatch[1]);
		if (!inspection) return error("Inspection not found", 404);
		return json(inspection);
	}

	if (pathname === "/api/treatments" && request.method === "GET") {
		const url = new URL(request.url);
		const dueBefore = url.searchParams.get("dueBefore") ?? undefined;
		const siteId = url.searchParams.get("siteId") ?? undefined;
		const hiveIndexParam = url.searchParams.get("hiveIndex");
		const hiveIndex = hiveIndexParam !== null ? Number(hiveIndexParam) : undefined;

		if (dueBefore === todayDate() || url.searchParams.get("due") === "true") {
			const due = await listDueTreatments(env.DB, dueBefore ?? todayDate());
			return json(due);
		}

		const treatments = await listTreatments(env.DB, { siteId, hiveIndex, dueBefore });
		return json(treatments);
	}

	if (pathname === "/api/treatments" && request.method === "POST") {
		let body: {
			siteId?: string;
			hiveIndex?: number;
			product?: string;
			appliedAt?: string;
			notes?: string | null;
		};
		try {
			body = await request.json();
		} catch {
			return error("Invalid JSON body");
		}

		if (!body.siteId || body.hiveIndex === undefined || !body.product) {
			return error("siteId, hiveIndex, and product are required");
		}

		const treatment = await createTreatment(env.DB, {
			siteId: body.siteId,
			hiveIndex: body.hiveIndex,
			product: body.product,
			appliedAt: body.appliedAt ?? todayDate(),
			notes: body.notes,
		});

		return json(treatment, 201);
	}

	const treatmentMatch = pathname.match(/^\/api\/treatments\/([^/]+)$/);
	if (treatmentMatch && request.method === "DELETE") {
		const deleted = await deleteTreatment(env.DB, treatmentMatch[1]);
		if (!deleted) return error("Treatment not found", 404);
		return json({ ok: true });
	}

	if (pathname === "/api/harvests" && request.method === "GET") {
		const url = new URL(request.url);
		const siteId = url.searchParams.get("siteId") ?? undefined;
		const year = url.searchParams.get("year") ? Number(url.searchParams.get("year")) : undefined;
		const harvests = await listHarvests(env.DB, { siteId, year });
		return json(harvests);
	}

	if (pathname === "/api/harvests" && request.method === "POST") {
		let body: {
			siteId?: string;
			hiveIndex?: number | null;
			harvestedAt?: string;
			frameCount?: number;
			weightLbs?: number | null;
			notes?: string | null;
			manifestId?: string | null;
		};
		try {
			body = await request.json();
		} catch {
			return error("Invalid JSON body");
		}

		if (!body.siteId || typeof body.frameCount !== "number") {
			return error("siteId and frameCount are required");
		}

		const harvest = await createHarvest(env.DB, {
			siteId: body.siteId,
			hiveIndex: body.hiveIndex,
			harvestedAt: body.harvestedAt ?? todayDate(),
			frameCount: body.frameCount,
			weightLbs: body.weightLbs,
			notes: body.notes,
			manifestId: body.manifestId,
		});

		return json(harvest, 201);
	}

	if (pathname === "/api/inventory" && request.method === "GET") {
		const inventory = await listInventory(env.DB);
		return json(inventory);
	}

	const inventoryMatch = pathname.match(/^\/api\/inventory\/([^/]+)$/);
	if (inventoryMatch && request.method === "PUT") {
		let body: { quantity?: number; parLevel?: number };
		try {
			body = await request.json();
		} catch {
			return error("Invalid JSON body");
		}

		if (typeof body.quantity !== "number") {
			return error("quantity is required");
		}

		const item = await updateInventoryItem(env.DB, inventoryMatch[1], body.quantity, body.parLevel);
		return json(item);
	}

	if (pathname === "/api/inventory/adjust" && request.method === "POST") {
		let body: { gearId?: string; delta?: number };
		try {
			body = await request.json();
		} catch {
			return error("Invalid JSON body");
		}

		if (!body.gearId || typeof body.delta !== "number") {
			return error("gearId and delta are required");
		}

		const item = await adjustInventory(env.DB, body.gearId, body.delta);
		return json(item);
	}

	if (pathname === "/api/attachments" && request.method === "GET") {
		const url = new URL(request.url);
		const parentType = url.searchParams.get("parentType");
		const parentId = url.searchParams.get("parentId");
		if (!parentType || !parentId) return error("parentType and parentId are required");

		const attachments = await listAttachments(env.DB, parentType, parentId);
		return json(attachments);
	}

	if (pathname === "/api/attachments" && request.method === "POST") {
		const contentType = request.headers.get("Content-Type") ?? "image/jpeg";
		const url = new URL(request.url);
		const pType = url.searchParams.get("parentType");
		const pId = url.searchParams.get("parentId");

		if (!pType || !pId) {
			return error("parentType and parentId query params are required");
		}

		if (!env.PHOTOS) {
			return error("Photo storage not configured", 503);
		}

		const r2Key = `${pType}/${pId}/${crypto.randomUUID()}`;
		const data = await request.arrayBuffer();

		if (!data.byteLength) {
			return error("Empty upload");
		}

		await env.PHOTOS.put(r2Key, data, { httpMetadata: { contentType } });

		const attachment = await createAttachment(env.DB, {
			parentType: pType,
			parentId: pId,
			r2Key,
			contentType,
		});

		return json(attachment, 201);
	}

	const attachmentMatch = pathname.match(/^\/api\/attachments\/([^/]+)$/);
	if (attachmentMatch && request.method === "GET") {
		const meta = await getAttachmentMeta(env.DB, attachmentMatch[1]);
		if (!meta) return error("Attachment not found", 404);

		if (!env.PHOTOS) {
			return error("Photo storage not configured", 503);
		}

		const object = await env.PHOTOS.get(meta.r2_key);
		if (!object) return error("Photo not found", 404);

		return new Response(object.body, {
			headers: {
				"Content-Type": meta.content_type,
				"Cache-Control": "public, max-age=86400",
			},
		});
	}

	if (pathname === "/api/analytics" && request.method === "GET") {
		const analytics = await getAnalytics(env.DB);
		return json(analytics);
	}

	if (pathname === "/api/chat" && request.method === "GET") {
		const url = new URL(request.url);
		const siteId = url.searchParams.get("siteId");
		const limitParam = url.searchParams.get("limit");
		const limit = limitParam ? Number(limitParam) : undefined;
		const messages = await listChatMessages(env.DB, {
			siteId: siteId || null,
			limit: Number.isFinite(limit) ? limit : undefined,
		});
		return json(messages);
	}

	if (pathname === "/api/chat" && request.method === "POST") {
		const body = (await request.json()) as {
			siteId?: string | null;
			authorName?: string;
			body?: string;
		};

		if (!body.authorName?.trim()) return error("authorName is required", 400);
		if (!body.body?.trim()) return error("body is required", 400);

		try {
			const message = await createChatMessage(env.DB, {
				siteId: body.siteId?.trim() || null,
				authorName: body.authorName,
				body: body.body,
			});
			return json(message, 201);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Failed to post message";
			const status = msg === "Site not found" ? 404 : 400;
			return error(msg, status);
		}
	}

	if (pathname === "/api/health" && request.method === "GET") {
		return json({ status: "ok", service: "bees-needs", storage: "d1" });
	}

	return error("Not found", 404);
}
