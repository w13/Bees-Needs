import type { HiveConfig, SuggestedTask } from "./types";

export interface HiveDelta {
	deepBroodDelta: number;
	honeySuperDelta: number;
	framesPerBox: number;
}

export function computeHiveDelta(current: HiveConfig, target: HiveConfig): HiveDelta {
	return {
		deepBroodDelta: target.deepBroodBoxes - current.deepBroodBoxes,
		honeySuperDelta: target.honeySupers - current.honeySupers,
		framesPerBox: target.framesPerBox,
	};
}

export function resolveTaskFromDelta(delta: HiveDelta, current: HiveConfig): SuggestedTask | null {
	const { deepBroodDelta, honeySuperDelta } = delta;

	if (deepBroodDelta === 0 && honeySuperDelta === 0) {
		return { playbookId: "routine-inspection", variables: {}, label: "Routine Inspection" };
	}

	if (deepBroodDelta > 0 && current.deepBroodBoxes === 0 && current.honeySupers === 0) {
		return { playbookId: "split-install", variables: {}, label: "Split Install" };
	}

	if (deepBroodDelta > 0 && honeySuperDelta <= 0) {
		return { playbookId: "brood-box-add", variables: { boxCount: deepBroodDelta }, label: "Add Brood Box" };
	}

	if (honeySuperDelta > 0 && deepBroodDelta <= 0) {
		return { playbookId: "super-add", variables: { superCount: honeySuperDelta }, label: "Add Honey Super" };
	}

	if (honeySuperDelta < 0 && deepBroodDelta <= 0) {
		return {
			playbookId: "super-remove",
			variables: { superCount: Math.abs(honeySuperDelta) },
			label: "Remove Honey Super",
		};
	}

	if (deepBroodDelta > 0 && honeySuperDelta > 0) {
		return {
			playbookId: "super-add",
			variables: { superCount: honeySuperDelta },
			label: "Add Honey Super (+ brood change)",
		};
	}

	return { playbookId: "routine-inspection", variables: {}, label: "Routine Inspection" };
}

export function hasChanges(delta: HiveDelta): boolean {
	return delta.deepBroodDelta !== 0 || delta.honeySuperDelta !== 0;
}
