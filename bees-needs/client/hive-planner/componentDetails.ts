import type { HiveConfig } from "./types";

export interface HiveComponentSelection {
	label: string;
	boxIndex: number | null;
}

export interface ComponentDetail {
	title: string;
	subtitle: string;
	description: string;
	facts: string[];
}

const MARK_LABELS: Record<string, string> = {
	blue: "Blue",
	white: "White",
	yellow: "Yellow",
	red: "Red",
	green: "Green",
};

export function getComponentDetail(
	selection: HiveComponentSelection,
	config: HiveConfig,
): ComponentDetail {
	const { label, boxIndex } = selection;

	switch (label) {
		case "Bottom board":
			return {
				title: "Bottom board",
				subtitle: "Hive floor",
				description:
					"Supports the colony and provides the landing board at the entrance. Inspect for debris, mites, and moisture.",
				facts: [
					"Screened bottoms improve ventilation",
					"Entrance faces the front of the hive",
					"Keep the notch clear for bee traffic",
				],
			};

		case "Deep brood": {
			const total = config.deepBroodBoxes;
			const n = boxIndex != null ? boxIndex + 1 : 1;
			const queenBits: string[] = [];
			if (boxIndex === 0 || boxIndex == null) {
				if (config.queenYear) queenBits.push(`Queen year: ${config.queenYear}`);
				if (config.queenMark) queenBits.push(`Mark: ${MARK_LABELS[config.queenMark] ?? config.queenMark}`);
				if (config.queenNotes) queenBits.push(`Notes: ${config.queenNotes}`);
			}
			return {
				title: total > 1 ? `Deep brood box ${n}` : "Deep brood box",
				subtitle: `${config.framesPerBox} frames · brood chamber`,
				description:
					n === 1
						? "Primary brood nest where the queen lays and workers raise brood. This is the heart of the colony."
						: "Upper brood chamber — brood, pollen, and honey arc upward as the colony expands.",
				facts: [
					`${total} deep box${total === 1 ? "" : "es"} in stack`,
					`Standard ${config.framesPerBox}-frame Langstroth depth`,
					...queenBits,
				].filter(Boolean),
			};
		}

		case "Honey super": {
			const total = config.honeySupers;
			const n = boxIndex != null ? boxIndex + 1 : 1;
			return {
				title: total > 1 ? `Honey super ${n}` : "Honey super",
				subtitle: `${config.framesPerBox} frames · surplus honey`,
				description:
					"Shallower box for surplus honey above the brood nest. Add when bees cover most brood frames and nectar is flowing.",
				facts: [
					`${total} super${total === 1 ? "" : "s"} planned`,
					`~${config.framesPerBox} frames per super`,
					"Harvest when capped — leave stores for winter",
				],
			};
		}

		case "Inner cover":
			return {
				title: "Inner cover",
				subtitle: "Top ventilation",
				description:
					"Sits beneath the outer lid with a bee escape notch. Improves airflow and makes lifting the lid gentler on the colony.",
				facts: [
					"Notch can face up or down depending on season",
					"Prevents bees from gluing the outer lid shut",
				],
			};

		case "Telescoping lid":
			return {
				title: "Telescoping lid",
				subtitle: "Weather protection",
				description:
					"Outer cover that sheds rain and shields the hive from sun. Extends past the boxes to protect seams.",
				facts: [
					"Check for warping after wet seasons",
					"Weight with a brick in windy apiaries",
				],
			};

		case "Entrance":
			return {
				title: "Entrance",
				subtitle: "Colony doorway",
				description:
					"Where foragers leave and return. Watch traffic here to gauge colony strength and temperament.",
				facts: [
					"Reduce entrance in cold weather or when weak",
					"Pollen-laden bees returning = active brood rearing",
				],
			};

		default:
			return {
				title: label,
				subtitle: "Hive component",
				description: "Part of your planned hive stack.",
				facts: [],
			};
	}
}
