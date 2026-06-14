import type { BeeState } from "./ambientBeeSimulation";

export type HiveSurface = "front" | "back" | "left" | "right" | "top";

export const HIVE_HALF_W = 0.45;
export const HIVE_HALF_D = 0.45;
const SURFACE_OUTSET = 0.01;

export interface LocalPoint {
	lx: number;
	ly: number;
	lz: number;
}

export function pickHiveSurface(): HiveSurface {
	const r = Math.random();
	if (r < 0.28) return "front";
	if (r < 0.48) return "back";
	if (r < 0.64) return "left";
	if (r < 0.8) return "right";
	return "top";
}

export function pickCrawlSpot(surface: HiveSurface, hiveH: number): { crawlU: number; crawlV: number } {
	const margin = 0.06;
	const uSpan = HIVE_HALF_W * 2 - margin * 2;
	const crawlU = (Math.random() - 0.5) * uSpan;
	if (surface === "top") {
		return { crawlU, crawlV: (Math.random() - 0.5) * (HIVE_HALF_D * 2 - margin * 2) };
	}
	return { crawlU, crawlV: margin + Math.random() * Math.max(0.15, hiveH - margin * 2) };
}

export function crawlSpotToLocal(surface: HiveSurface, u: number, v: number, hiveH: number): LocalPoint {
	switch (surface) {
		case "front":
			return { lx: u, ly: v, lz: HIVE_HALF_D + SURFACE_OUTSET };
		case "back":
			return { lx: u, ly: v, lz: -HIVE_HALF_D - SURFACE_OUTSET };
		case "right":
			return { lx: HIVE_HALF_W + SURFACE_OUTSET, ly: v, lz: u };
		case "left":
			return { lx: -HIVE_HALF_W - SURFACE_OUTSET, ly: v, lz: u };
		case "top":
			return { lx: u, ly: hiveH + SURFACE_OUTSET, lz: v };
	}
}

export function hiveLocalToWorld(
	lx: number,
	ly: number,
	lz: number,
	yaw: number,
	offsetX: number,
): { x: number; y: number; z: number } {
	const c = Math.cos(yaw);
	const s = Math.sin(yaw);
	return {
		x: lx * c + lz * s + offsetX,
		y: ly,
		z: -lx * s + lz * c,
	};
}

export function surfaceTakeoffNormal(surface: HiveSurface): LocalPoint {
	switch (surface) {
		case "front":
			return { lx: (Math.random() - 0.5) * 0.35, ly: 0.55, lz: 1 };
		case "back":
			return { lx: (Math.random() - 0.5) * 0.35, ly: 0.55, lz: -1 };
		case "right":
			return { lx: 1, ly: 0.55, lz: (Math.random() - 0.5) * 0.35 };
		case "left":
			return { lx: -1, ly: 0.55, lz: (Math.random() - 0.5) * 0.35 };
		case "top":
			return { lx: (Math.random() - 0.5) * 0.5, ly: 1, lz: (Math.random() - 0.5) * 0.5 };
	}
}

export function crawlOrientation(surface: HiveSurface, heading: number): { x: number; y: number; z: number } {
	switch (surface) {
		case "front":
			return { x: 0.12, y: heading, z: Math.PI / 2 };
		case "back":
			return { x: -0.12, y: heading + Math.PI, z: -Math.PI / 2 };
		case "right":
			return { x: 0.1, y: heading, z: -Math.PI / 2 };
		case "left":
			return { x: -0.1, y: heading, z: Math.PI / 2 };
		case "top":
			return { x: 0.08, y: heading, z: 0 };
	}
}

export function clampCrawlUV(bee: BeeState, hiveH: number): void {
	const margin = 0.05;
	const uMin = -HIVE_HALF_W + margin;
	const uMax = HIVE_HALF_W - margin;
	const vMin = bee.surface === "top" ? -HIVE_HALF_D + margin : margin;
	const vMax = bee.surface === "top" ? HIVE_HALF_D - margin : hiveH - margin;

	if (bee.crawlU < uMin || bee.crawlU > uMax) {
		bee.crawlU = Math.max(uMin, Math.min(uMax, bee.crawlU));
		bee.crawlHeading = Math.PI - bee.crawlHeading + (Math.random() - 0.5) * 0.4;
	}
	if (bee.crawlV < vMin || bee.crawlV > vMax) {
		bee.crawlV = Math.max(vMin, Math.min(vMax, bee.crawlV));
		bee.crawlHeading = -bee.crawlHeading + (Math.random() - 0.5) * 0.4;
	}
}

export function beginHiveLanding(bee: BeeState, hiveH: number, now: number): void {
	bee.surface = pickHiveSurface();
	const spot = pickCrawlSpot(bee.surface, hiveH);
	bee.crawlU = spot.crawlU;
	bee.crawlV = spot.crawlV;
	bee.crawlHeading = Math.random() * Math.PI * 2;
	bee.crawlSpeed = 0.035 + Math.random() * 0.065;
	bee.crawlUntil = now + 10 + Math.random() * 30;
	bee.approachUntil = now + 0.35 + Math.random() * 0.65;
	bee.mode = "approaching";
}

export function beginBeeTakeoff(bee: BeeState, now: number): void {
	bee.mode = "takeoff";
	bee.takeoffUntil = now + 0.45 + Math.random() * 0.55;
}
