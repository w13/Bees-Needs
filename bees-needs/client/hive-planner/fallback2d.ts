import type { HiveComponentSelection } from "./componentDetails";
import type { HiveConfig } from "./types";

const LABEL_MAP: Record<string, string> = {
	Bottom: "Bottom board",
	Deep: "Deep brood",
	Super: "Honey super",
	Cover: "Inner cover",
	Lid: "Telescoping lid",
};

export function renderFallback2d(
	container: HTMLElement,
	current: HiveConfig,
	target: HiveConfig,
	showGhost: boolean,
	onSelect?: (selection: HiveComponentSelection) => void,
): void {
	const layers: { label: string; count: number; cls: string }[] = [
		{ label: "Bottom", count: 1, cls: "stack-bottom" },
		{ label: "Deep", count: target.deepBroodBoxes, cls: "stack-deep" },
		{ label: "Super", count: target.honeySupers, cls: "stack-super" },
		{ label: "Cover", count: 1, cls: "stack-cover" },
		{ label: "Lid", count: 1, cls: "stack-lid" },
	];

	const ghostLayers = showGhost
		? `
		<div class="stack-2d-col stack-2d-ghost">
			<span class="stack-2d-label">Current</span>
			${renderLayers([
				{ label: "Bottom", count: 1, cls: "stack-bottom" },
				{ label: "Deep", count: current.deepBroodBoxes, cls: "stack-deep" },
				{ label: "Super", count: current.honeySupers, cls: "stack-super" },
				{ label: "Cover", count: 1, cls: "stack-cover" },
				{ label: "Lid", count: 1, cls: "stack-lid" },
			], false)}
		</div>`
		: "";

	container.innerHTML = `
		<div class="stack-2d">
			${ghostLayers}
			<div class="stack-2d-col stack-2d-planned">
				<span class="stack-2d-label">Planned</span>
				${renderLayers(layers, true)}
			</div>
		</div>`;

	if (onSelect) {
		container.querySelectorAll<HTMLElement>(".stack-block[data-hive-label]").forEach((block) => {
			block.addEventListener("click", () => {
				const shortLabel = block.dataset.hiveLabel ?? "";
				const boxIndex = block.dataset.boxIndex != null ? Number(block.dataset.boxIndex) : null;
				onSelect({
					label: LABEL_MAP[shortLabel] ?? shortLabel,
					boxIndex,
				});
				container.querySelectorAll(".stack-block--selected").forEach((el) => {
					el.classList.remove("stack-block--selected");
				});
				block.classList.add("stack-block--selected");
			});
		});
	}
}

function renderLayers(
	layers: { label: string; count: number; cls: string }[],
	interactive: boolean,
): string {
	return layers
		.flatMap((layer) => {
			if (layer.count <= 0) return [];
			return Array.from({ length: layer.count }, (_, i) => {
				const attrs = interactive
					? ` role="button" tabindex="0" data-hive-label="${layer.label}" data-box-index="${layer.count > 1 ? i : ""}"`
					: "";
				return `<div class="stack-block ${layer.cls}"${attrs} title="${layer.label}"></div>`;
			});
		})
		.join("");
}

export function clearFallback2d(container: HTMLElement): void {
	container.innerHTML = "";
}
