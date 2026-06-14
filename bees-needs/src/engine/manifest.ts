import { listInventory } from "../db/queries";
import { getSite } from "../db/queries";
import { calculateTaskForSite } from "./task-engine";
import type { DailyManifest, GearItem, InventoryShortage, SiteTask, TaskResult } from "../types";

function mergeGear(items: GearItem[]): GearItem[] {
	const merged = new Map<string, GearItem>();

	for (const item of items) {
		const existing = merged.get(item.id);
		if (existing) {
			existing.quantity += item.quantity;
		} else {
			merged.set(item.id, { ...item });
		}
	}

	return [...merged.values()].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
}

export async function computeShortages(
	db: D1Database,
	truckLoadingList: GearItem[],
): Promise<InventoryShortage[]> {
	const inventory = await listInventory(db);
	const stock = new Map(inventory.map((i) => [i.gearId, i.quantity]));
	const shortages: InventoryShortage[] = [];

	for (const item of truckLoadingList) {
		const onHand = stock.get(item.id) ?? 0;
		if (onHand < item.quantity) {
			shortages.push({
				gearId: item.id,
				name: item.name,
				needed: item.quantity,
				onHand,
			});
		}
	}

	return shortages;
}

export async function buildDailyManifest(
	db: D1Database,
	tasks: SiteTask[],
	date?: string,
): Promise<DailyManifest | { error: string }> {
	const perSite: TaskResult[] = [];

	for (const task of tasks) {
		const site = await getSite(db, task.siteId);
		if (!site) {
			return { error: `Unknown site: ${task.siteId}` };
		}

		const result = calculateTaskForSite(task.playbookId, site, task.variables);
		if ("error" in result) {
			return result;
		}
		perSite.push(result);
	}

	const truckLoadingList = mergeGear(perSite.flatMap((t) => t.gear));
	const shortages = await computeShortages(db, truckLoadingList);

	return {
		date: date ?? new Date().toISOString().slice(0, 10),
		truckLoadingList,
		perSite,
		shortages,
	};
}
