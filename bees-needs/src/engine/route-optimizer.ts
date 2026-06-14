import type { Site, SiteTask } from "../types";

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
	const R = 6371;
	const dLat = ((lat2 - lat1) * Math.PI) / 180;
	const dLon = ((lon2 - lon1) * Math.PI) / 180;
	const a =
		Math.sin(dLat / 2) ** 2 +
		Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
	return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export interface SiteCoords {
	siteId: string;
	lat: number;
	lon: number;
}

export function optimizeRoute(
	tasks: SiteTask[],
	coordsBySite: Map<string, SiteCoords>,
): SiteTask[] {
	if (tasks.length <= 1) return [...tasks];

	const withCoords = tasks.filter((t) => coordsBySite.has(t.siteId));
	const withoutCoords = tasks.filter((t) => !coordsBySite.has(t.siteId));

	if (withCoords.length === 0) return [...tasks];

	const remaining = [...withCoords];
	const ordered: SiteTask[] = [];
	let current = coordsBySite.get(remaining[0].siteId)!;

	ordered.push(remaining.shift()!);

	while (remaining.length > 0) {
		let bestIdx = 0;
		let bestDist = Infinity;

		for (let i = 0; i < remaining.length; i++) {
			const c = coordsBySite.get(remaining[i].siteId)!;
			const d = haversineKm(current.lat, current.lon, c.lat, c.lon);
			if (d < bestDist) {
				bestDist = d;
				bestIdx = i;
			}
		}

		const next = remaining.splice(bestIdx, 1)[0];
		ordered.push(next);
		current = coordsBySite.get(next.siteId)!;
	}

	return [...ordered, ...withoutCoords];
}

export function waypointsUrl(sites: Site[], taskOrder: SiteTask[]): string {
	const addrs = taskOrder
		.map((t) => sites.find((s) => s.id === t.siteId)?.address)
		.filter(Boolean) as string[];

	if (addrs.length === 0) return "";
	if (addrs.length === 1) {
		return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addrs[0])}`;
	}

	const destination = addrs[addrs.length - 1];
	const waypoints = addrs.slice(0, -1).map(encodeURIComponent).join("|");
	return `https://www.google.com/maps/dir/?api=1&waypoints=${waypoints}&destination=${encodeURIComponent(destination)}`;
}
