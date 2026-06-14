import type { HiveConfig } from "./types";

export type FrameState = "harvest" | "capped" | "nectar" | "building" | "empty" | "burr";
export type OverallHealth = "strong" | "good" | "fair" | "attention";

export interface FrameHealth {
	index: number;
	cappedPercent: number;
	nectarPercent: number;
	state: FrameState;
}

export interface InspectionSnapshot {
	queenSeen?: boolean;
	broodPattern?: string | null;
	temperament?: string | null;
	inspectedAt?: string;
	notes?: string | null;
	queenCells?: string | null;
	population?: string | null;
	honeyStores?: string | null;
	mites?: string | null;
	varroaDropCount?: number | null;
	foulbrood?: string | null;
	requeenNeeded?: boolean;
	treatmentNeeded?: boolean;
	robbing?: string | null;
}

export interface SuperHealthProfile {
	overallHealth: OverallHealth;
	healthScore: number;
	status: string;
	statusDetail: string;
	frameSummary: string;
	flags: string[];
	frames: FrameHealth[];
}

export interface HealthContext {
	siteId: string;
	hiveIndex: number;
	inspection?: InspectionSnapshot | null;
}

function frameSeed(ctx: HealthContext, boxIndex: number | null, frame: number): number {
	let h = 0;
	const key = `${ctx.siteId}:${ctx.hiveIndex}:${boxIndex ?? 0}:${frame}`;
	for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 997;
	return h / 997;
}

const HEALTH_COLORS: Record<OverallHealth, number> = {
	strong: 0x2d8a4e,
	good: 0x6aaa38,
	fair: 0xd4a017,
	attention: 0xc45c28,
};

const FRAME_COLORS: Record<FrameState, number> = {
	harvest: 0xf0c830,
	capped: 0xe8b820,
	nectar: 0xd8e878,
	building: 0xc8a858,
	empty: 0x9a8868,
	burr: 0xc47830,
};

export function healthColor(health: OverallHealth): number {
	return HEALTH_COLORS[health];
}

export function frameStateColor(state: FrameState): number {
	return FRAME_COLORS[state];
}

export function computeSuperHealth(
	config: HiveConfig,
	boxIndex: number | null,
	ctx: HealthContext,
): SuperHealthProfile {
	const frameCount = config.framesPerBox;
	const superNum = boxIndex ?? 0;
	const totalSupers = Math.max(1, config.honeySupers);
	const heightFactor = (superNum + 1) / totalSupers;
	const flags: string[] = [];

	const queenAge =
		config.queenYear != null ? new Date().getFullYear() - config.queenYear : null;
	if (queenAge != null && queenAge >= 3) flags.push("Queen 3+ years — plan replacement");
	else if (queenAge === 2) flags.push("Queen entering 3rd season");

	if (ctx.inspection) {
		if (!ctx.inspection.queenSeen) flags.push("Queen not seen last inspection");
		if (ctx.inspection.broodPattern === "spotty") flags.push("Spotty brood below — check queen");
		if (ctx.inspection.broodPattern === "drone-laying") flags.push("Drone-laying pattern — requeen");
		if (ctx.inspection.temperament === "defensive" || ctx.inspection.temperament === "aggressive") {
			flags.push("Defensive — use smoke, suit up");
		}
		if (ctx.inspection.queenCells && ctx.inspection.queenCells !== "none") {
			flags.push(`Queen cells: ${ctx.inspection.queenCells}`);
		}
		if (ctx.inspection.population === "low") flags.push("Low population");
		if (ctx.inspection.honeyStores === "low") flags.push("Low honey stores in brood nest");
		if (ctx.inspection.mites === "high" || ctx.inspection.mites === "moderate") {
			flags.push(`Mites ${ctx.inspection.mites} — plan treatment`);
		}
		if (typeof ctx.inspection.varroaDropCount === "number" && ctx.inspection.varroaDropCount >= 30) {
			flags.push(`High mite drop (${ctx.inspection.varroaDropCount}/24h)`);
		}
		if (ctx.inspection.foulbrood === "suspected" || ctx.inspection.foulbrood === "confirmed") {
			flags.push("Foulbrood concern — do not share gear");
		}
		if (ctx.inspection.robbing === "active") flags.push("Active robbing — reduce entrance");
		if (ctx.inspection.requeenNeeded) flags.push("Requeen flagged on last inspection");
		if (ctx.inspection.treatmentNeeded) flags.push("Treatment due from inspection");
	}

	const frames: FrameHealth[] = [];
	for (let f = 0; f < frameCount; f++) {
		const jitter = frameSeed(ctx, boxIndex, f);
		let capped = 35 + heightFactor * 48 + jitter * 22;

		if (ctx.inspection?.broodPattern === "spotty" && f % 4 === 2) capped -= 28;
		if (f === 0 || f === frameCount - 1) capped -= 8;

		capped = Math.max(8, Math.min(98, capped));
		const nectar = Math.max(0, Math.min(40, 50 - capped + jitter * 15));

		let state: FrameState;
		if (capped >= 82) state = "harvest";
		else if (capped >= 62) state = "capped";
		else if (capped >= 38) state = "nectar";
		else if (capped >= 18) state = "building";
		else if (jitter > 0.88 && f % 5 === 4) state = "burr";
		else state = "empty";

		frames.push({ index: f, cappedPercent: Math.round(capped), nectarPercent: Math.round(nectar), state });
	}

	const avgCapped = frames.reduce((s, fr) => s + fr.cappedPercent, 0) / frames.length;
	const harvestFrames = frames.filter((fr) => fr.state === "harvest" || fr.state === "capped").length;

	let status: string;
	let statusDetail: string;
	if (avgCapped >= 78 && harvestFrames >= frameCount * 0.6) {
		status = "Ready to harvest";
		statusDetail = harvestFrames + " of " + frameCount + " frames mostly capped — extract when dry.";
	} else if (avgCapped >= 52) {
		status = "Filling well";
		statusDetail = "Nectar curing on frames — check again in 1–2 weeks.";
	} else if (avgCapped >= 28) {
		status = "Building stores";
		statusDetail = "Colony drawing comb and packing nectar — supers needed if flow is on.";
	} else {
		status = "Light stores";
		statusDetail = "Little surplus honey here — feed or wait for a stronger flow.";
	}

	if (ctx.inspection?.temperament === "defensive" || ctx.inspection?.temperament === "aggressive") {
		statusDetail = "Smoke first, crack the super gently. " + statusDetail;
	}

	let healthScore = Math.round(avgCapped);
	if (ctx.inspection && !ctx.inspection.queenSeen) healthScore -= 12;
	if (ctx.inspection?.broodPattern === "spotty") healthScore -= 10;
	if (ctx.inspection?.broodPattern === "drone-laying") healthScore -= 18;
	if (ctx.inspection?.temperament === "defensive") healthScore -= 5;
	if (ctx.inspection?.temperament === "aggressive") healthScore -= 10;
	if (ctx.inspection?.population === "low") healthScore -= 8;
	if (ctx.inspection?.honeyStores === "low") healthScore -= 6;
	if (ctx.inspection?.mites === "high") healthScore -= 15;
	if (ctx.inspection?.mites === "moderate") healthScore -= 8;
	healthScore = Math.max(0, Math.min(100, healthScore));

	let overallHealth: OverallHealth;
	if (healthScore >= 78) overallHealth = "strong";
	else if (healthScore >= 58) overallHealth = "good";
	else if (healthScore >= 38) overallHealth = "fair";
	else overallHealth = "attention";

	const nectarCount = frames.filter((fr) => fr.state === "nectar").length;
	const drawingCount = frames.filter((fr) => fr.state === "building" || fr.state === "empty").length;
	const frameSummary =
		String(harvestFrames) + " harvest-ready · " + String(nectarCount) + " nectar · " + String(drawingCount) + " drawing";

	return {
		overallHealth,
		healthScore,
		status,
		statusDetail,
		frameSummary,
		flags,
		frames,
	};
}

export function healthLabel(health: OverallHealth): string {
	const labels: Record<OverallHealth, string> = {
		strong: "Strong",
		good: "Good",
		fair: "Fair",
		attention: "Needs attention",
	};
	return labels[health];
}
