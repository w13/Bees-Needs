import { PLAYBOOKS } from "../data/playbooks";
import { countOverdueTreatments, getHarvestBySite, getHarvestTotalLbs, listSites } from "../db/queries";
import type {
	Analytics,
	AnalyticsKpis,
	DailyActivity,
	DayOfWeekActivity,
	GearItem,
	GearUsage,
	NamedMetric,
	SiteUtilization,
} from "../types";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function playbookName(id: string): string {
	return PLAYBOOKS.find((p) => p.id === id)?.name ?? id;
}

function withPercentages(items: { id: string; name: string; count: number }[]): NamedMetric[] {
	const total = items.reduce((sum, item) => sum + item.count, 0);
	return items
		.map((item) => ({
			...item,
			percentage: total > 0 ? Math.round((item.count / total) * 100) : 0,
		}))
		.sort((a, b) => b.count - a.count);
}

function lastNDays(n: number): string[] {
	const days: string[] = [];
	const now = new Date();
	for (let i = n - 1; i >= 0; i--) {
		const d = new Date(now);
		d.setUTCDate(d.getUTCDate() - i);
		days.push(d.toISOString().slice(0, 10));
	}
	return days;
}

function aggregateGear(manifestRows: { data_json: string }[]): GearUsage[] {
	const totals = new Map<string, GearUsage>();

	for (const row of manifestRows) {
		const data = JSON.parse(row.data_json) as { truckLoadingList: GearItem[] };
		for (const item of data.truckLoadingList) {
			const existing = totals.get(item.id);
			if (existing) {
				existing.totalQuantity += item.quantity;
			} else {
				totals.set(item.id, {
					id: item.id,
					name: item.name,
					category: item.category,
					totalQuantity: item.quantity,
				});
			}
		}
	}

	return [...totals.values()].sort((a, b) => b.totalQuantity - a.totalQuantity).slice(0, 8);
}

export async function getAnalytics(db: D1Database): Promise<Analytics> {
	const sites = await listSites(db);

	const [visitTotals, playbookRows, dailyRows, dowRows, manifestCount, planningDays, manifestGear] =
		await Promise.all([
			db
				.prepare(
					`SELECT pt.site_id AS id, s.name, COUNT(*) AS count
					 FROM plan_tasks pt
					 JOIN sites s ON s.id = pt.site_id
					 GROUP BY pt.site_id
					 ORDER BY count DESC`,
				)
				.all<{ id: string; name: string; count: number }>(),
			db
				.prepare("SELECT playbook_id AS id, COUNT(*) AS count FROM plan_tasks GROUP BY playbook_id")
				.all<{ id: string; count: number }>(),
			db
				.prepare("SELECT plan_date AS date, COUNT(*) AS visits FROM plan_tasks GROUP BY plan_date")
				.all<{ date: string; visits: number }>(),
			db
				.prepare(
					`SELECT CAST(strftime('%w', plan_date) AS INTEGER) AS day_index, COUNT(*) AS visits
					 FROM plan_tasks GROUP BY day_index`,
				)
				.all<{ day_index: number; visits: number }>(),
			db.prepare("SELECT COUNT(*) AS count FROM manifests").first<{ count: number }>(),
			db
				.prepare("SELECT COUNT(DISTINCT plan_date) AS count FROM plan_tasks")
				.first<{ count: number }>(),
			db.prepare("SELECT data_json FROM manifests").all<{ data_json: string }>(),
		]);

	const siteVisits = withPercentages(
		(visitTotals.results ?? []).map((row) => ({ id: row.id, name: row.name, count: row.count })),
	);

	const playbookUsage = withPercentages(
		(playbookRows.results ?? []).map((row) => ({
			id: row.id,
			name: playbookName(row.id),
			count: row.count,
		})),
	);

	const dailyMap = new Map((dailyRows.results ?? []).map((row) => [row.date, row.visits]));
	const dailyActivity: DailyActivity[] = lastNDays(14).map((date) => ({
		date,
		visits: dailyMap.get(date) ?? 0,
	}));

	const dowTotal = (dowRows.results ?? []).reduce((sum, row) => sum + row.visits, 0);
	const dowMap = new Map((dowRows.results ?? []).map((row) => [row.day_index, row.visits]));
	const dayOfWeek: DayOfWeekActivity[] = [1, 2, 3, 4, 5, 6, 0].map((dayIndex) => {
		const visits = dowMap.get(dayIndex) ?? 0;
		return {
			day: DAY_NAMES[dayIndex],
			dayIndex,
			visits,
			percentage: dowTotal > 0 ? Math.round((visits / dowTotal) * 100) : 0,
		};
	});

	const totalPlannedVisits = siteVisits.reduce((sum, s) => sum + s.count, 0);
	const planningDayCount = planningDays?.count ?? 0;

	const kpis: AnalyticsKpis = {
		totalPlannedVisits,
		totalManifests: manifestCount?.count ?? 0,
		activeSites: siteVisits.length,
		registeredSites: sites.length,
		planningDays: planningDayCount,
		avgVisitsPerDay:
			planningDayCount > 0 ? Math.round((totalPlannedVisits / planningDayCount) * 10) / 10 : 0,
	};

	const siteUtilization: SiteUtilization[] = sites
		.map((site) => {
			const visits = siteVisits.find((s) => s.id === site.id)?.count ?? 0;
			const hiveCount = site.hives.length;
			return {
				siteId: site.id,
				siteName: site.name,
				visits,
				hiveCount,
				visitsPerHive: hiveCount > 0 ? Math.round((visits / hiveCount) * 10) / 10 : 0,
			};
		})
		.sort((a, b) => b.visitsPerHive - a.visitsPerHive);

	const topGear = aggregateGear(manifestGear.results ?? []);

	const [overdueTreatments, harvestTotalLbs, harvestBySite] = await Promise.all([
		countOverdueTreatments(db),
		getHarvestTotalLbs(db),
		getHarvestBySite(db),
	]);

	return {
		kpis,
		siteVisits,
		siteUtilization,
		playbookUsage,
		dailyActivity,
		dayOfWeek,
		topGear,
		overdueTreatments,
		harvestTotalLbs,
		harvestBySite,
	};
}
