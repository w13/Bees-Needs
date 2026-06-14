import type { Playbook } from "../types";

export const PLAYBOOKS: Playbook[] = [
	{
		id: "split-install",
		name: "Split Install",
		description: "Set up a new colony from a split — full hive kit plus queen introduction.",
		baseGear: [
			{ id: "bottom-board", name: "Bottom board", quantity: 1, category: "hive" },
			{ id: "deep-box", name: "Deep brood box", quantity: 1, category: "hive" },
			{ id: "frames", name: "Frames (with foundation)", quantity: 10, category: "hive" },
			{ id: "inner-cover", name: "Inner cover", quantity: 1, category: "hive" },
			{ id: "telescoping-lid", name: "Telescoping lid", quantity: 1, category: "hive" },
			{ id: "queen-cage", name: "Queen cage", quantity: 1, category: "hive" },
			{ id: "hive-tool", name: "Hive tool", quantity: 1, category: "tools" },
			{ id: "smoker", name: "Smoker + fuel", quantity: 1, category: "tools" },
		],
	},
	{
		id: "mite-treatment",
		name: "Mite Treatment",
		description: "Varroa treatment with Apivar or Formic Pro — includes PPE.",
		baseGear: [
			{ id: "apivar-strips", name: "Apivar strips", quantity: 2, unit: "strips", category: "consumables" },
			{ id: "nitrile-gloves", name: "Nitrile gloves", quantity: 2, unit: "pairs", category: "safety" },
			{ id: "respirator", name: "Organic vapor respirator", quantity: 1, category: "safety" },
			{ id: "hive-tool", name: "Hive tool", quantity: 1, category: "tools" },
			{ id: "smoker", name: "Smoker + fuel", quantity: 1, category: "tools" },
		],
		variables: [
			{
				key: "hiveCount",
				label: "Number of hives to treat",
				defaultValue: 1,
				min: 1,
				max: 50,
				multiplierFor: "apivar-strips",
			},
		],
	},
	{
		id: "honey-harvest",
		name: "Honey Harvest",
		description: "Extract honey from supers — buckets scale with frame count.",
		baseGear: [
			{ id: "hive-tool", name: "Hive tool", quantity: 1, category: "tools" },
			{ id: "bee-brush", name: "Bee brush", quantity: 1, category: "tools" },
			{ id: "fume-board", name: "Fume board", quantity: 1, category: "tools" },
			{ id: "buckets", name: "Food-grade buckets", quantity: 1, unit: "buckets", category: "consumables" },
			{ id: "strainer", name: "Honey strainer", quantity: 1, category: "tools" },
			{ id: "nitrile-gloves", name: "Nitrile gloves", quantity: 1, unit: "pair", category: "safety" },
		],
		variables: [
			{
				key: "frameCount",
				label: "Frames to harvest",
				defaultValue: 9,
				min: 1,
				max: 100,
				multiplierFor: "buckets",
				scaleDivisor: 9,
			},
		],
	},
	{
		id: "routine-inspection",
		name: "Routine Inspection",
		description: "Standard hive check — tools only, no hive components.",
		baseGear: [
			{ id: "hive-tool", name: "Hive tool", quantity: 1, category: "tools" },
			{ id: "smoker", name: "Smoker + fuel", quantity: 1, category: "tools" },
			{ id: "bee-brush", name: "Bee brush", quantity: 1, category: "tools" },
			{ id: "frame-grip", name: "Frame grip", quantity: 1, category: "tools" },
			{ id: "notebook", name: "Inspection notebook", quantity: 1, category: "other" },
		],
	},
	{
		id: "super-add",
		name: "Add Honey Super",
		description: "Stack a new honey super on an existing hive.",
		baseGear: [
			{ id: "honey-super", name: "Honey super", quantity: 1, category: "hive" },
			{ id: "super-frames", name: "Super frames (with foundation)", quantity: 9, category: "hive" },
			{ id: "hive-tool", name: "Hive tool", quantity: 1, category: "tools" },
			{ id: "smoker", name: "Smoker + fuel", quantity: 1, category: "tools" },
		],
		variables: [
			{
				key: "superCount",
				label: "Number of supers to add",
				defaultValue: 1,
				min: 1,
				max: 10,
				multiplierFor: ["honey-super", "super-frames"],
			},
		],
	},
	{
		id: "super-remove",
		name: "Remove Honey Super",
		description: "Pull honey supers from the hive for harvest or seasonal management.",
		baseGear: [
			{ id: "hive-tool", name: "Hive tool", quantity: 1, category: "tools" },
			{ id: "bee-brush", name: "Bee brush", quantity: 1, category: "tools" },
			{ id: "fume-board", name: "Fume board", quantity: 1, category: "tools" },
			{ id: "buckets", name: "Food-grade buckets", quantity: 1, unit: "buckets", category: "consumables" },
			{ id: "nitrile-gloves", name: "Nitrile gloves", quantity: 1, unit: "pair", category: "safety" },
		],
		variables: [
			{
				key: "superCount",
				label: "Number of supers to remove",
				defaultValue: 1,
				min: 1,
				max: 10,
				multiplierFor: "buckets",
			},
		],
	},
	{
		id: "brood-box-add",
		name: "Add Brood Box",
		description: "Add a deep brood box with frames to an existing hive.",
		baseGear: [
			{ id: "deep-box", name: "Deep brood box", quantity: 1, category: "hive" },
			{ id: "frames", name: "Frames (with foundation)", quantity: 10, category: "hive" },
			{ id: "hive-tool", name: "Hive tool", quantity: 1, category: "tools" },
			{ id: "smoker", name: "Smoker + fuel", quantity: 1, category: "tools" },
		],
		variables: [
			{
				key: "boxCount",
				label: "Number of brood boxes to add",
				defaultValue: 1,
				min: 1,
				max: 5,
				multiplierFor: ["deep-box", "frames"],
			},
		],
	},
];

export function getPlaybook(id: string): Playbook | undefined {
	return PLAYBOOKS.find((p) => p.id === id);
}
