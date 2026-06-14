import type { Playbook } from "../types";

export interface SeasonalPrompt {
	playbookId: string;
	reason: string;
	months: number[];
}

export const SEASONAL_PROMPTS: SeasonalPrompt[] = [
	{
		months: [1, 2],
		playbookId: "routine-inspection",
		reason: "Winter cluster check — verify stores and moisture",
	},
	{
		months: [3, 4, 5],
		playbookId: "routine-inspection",
		reason: "Swarm season — check for queen cells and space",
	},
	{
		months: [3, 4, 5],
		playbookId: "super-add",
		reason: "Spring nectar flow — add supers before overcrowding",
	},
	{
		months: [6, 7, 8],
		playbookId: "honey-harvest",
		reason: "Peak harvest window — pull capped supers",
	},
	{
		months: [6, 7, 8],
		playbookId: "mite-treatment",
		reason: "Post-harvest mite treatment before fall buildup",
	},
	{
		months: [9, 10],
		playbookId: "mite-treatment",
		reason: "Fall mite treatment — critical before winter",
	},
	{
		months: [9, 10],
		playbookId: "super-remove",
		reason: "Remove empty supers before winter cluster",
	},
	{
		months: [11, 12],
		playbookId: "routine-inspection",
		reason: "Winter prep — verify weight and entrance reducers",
	},
];

export function getSeasonalPrompts(month = new Date().getMonth() + 1): SeasonalPrompt[] {
	const m = month >= 1 && month <= 12 ? month : new Date().getMonth() + 1;
	return SEASONAL_PROMPTS.filter((p) => p.months.includes(m)).slice(0, 3);
}

export function enrichPrompts(
	prompts: SeasonalPrompt[],
	playbooks: Playbook[],
): { playbookId: string; playbookName: string; reason: string }[] {
	return prompts.map((p) => ({
		playbookId: p.playbookId,
		playbookName: playbooks.find((pb) => pb.id === p.playbookId)?.name ?? p.playbookId,
		reason: p.reason,
	}));
}
