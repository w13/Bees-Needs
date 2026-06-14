import { getPlaybook } from "../data/playbooks";
import type { GearItem, Playbook, Site, TaskResult } from "../types";

function applyVariables(playbook: Playbook, variables: Record<string, number>): GearItem[] {
	const gear = playbook.baseGear.map((item) => ({ ...item }));

	for (const variable of playbook.variables ?? []) {
		const value = variables[variable.key] ?? variable.defaultValue;
		const scaledValue = variable.scaleDivisor
			? Math.ceil(value / variable.scaleDivisor)
			: value;
		const targetIds = variable.multiplierFor
			? Array.isArray(variable.multiplierFor)
				? variable.multiplierFor
				: [variable.multiplierFor]
			: [];

		for (const targetId of targetIds) {
			const target = gear.find((g) => g.id === targetId);
			if (target) {
				const baseQty = playbook.baseGear.find((g) => g.id === targetId)?.quantity ?? 1;
				target.quantity = baseQty * scaledValue;
			}
		}
	}

	return gear;
}

export function calculateTaskForSite(
	playbookId: string,
	site: Site,
	variables: Record<string, number> = {},
): TaskResult | { error: string } {
	const playbook = getPlaybook(playbookId);
	if (!playbook) {
		return { error: `Unknown playbook: ${playbookId}` };
	}

	return {
		playbookId: playbook.id,
		playbookName: playbook.name,
		siteId: site.id,
		siteName: site.name,
		gear: applyVariables(playbook, variables),
	};
}
