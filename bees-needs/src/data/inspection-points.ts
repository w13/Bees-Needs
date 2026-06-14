export type InspectionFieldType = "boolean" | "enum" | "number";

export interface InspectionOption {
	value: string;
	label: string;
	icon?: string;
}

export interface InspectionFieldDef {
	key: string;
	label: string;
	type: InspectionFieldType;
	options?: InspectionOption[];
	min?: number;
	max?: number;
	placeholder?: string;
	legacyColumn?: "queen_seen" | "brood_pattern" | "temperament";
}

export interface InspectionCategory {
	id: string;
	label: string;
	icon: string;
	fields: InspectionFieldDef[];
}

export const INSPECTION_CATEGORIES: InspectionCategory[] = [
	{
		id: "queen-brood",
		label: "Queen & brood",
		icon: "👑",
		fields: [
			{ key: "queenSeen", label: "Queen seen", type: "boolean", legacyColumn: "queen_seen" },
			{ key: "eggsSeen", label: "Eggs seen", type: "boolean" },
			{ key: "larvaeSeen", label: "Larvae seen", type: "boolean" },
			{ key: "cappedBroodSeen", label: "Capped brood seen", type: "boolean" },
			{
				key: "broodPattern",
				label: "Brood pattern",
				type: "enum",
				legacyColumn: "brood_pattern",
				options: [
					{ value: "solid", label: "Solid", icon: "🟢" },
					{ value: "spotty", label: "Spotty", icon: "🟡" },
					{ value: "none", label: "None", icon: "⚪" },
					{ value: "drone-laying", label: "Drone-laying", icon: "🔴" },
				],
			},
			{
				key: "queenCells",
				label: "Queen cells",
				type: "enum",
				options: [
					{ value: "none", label: "None", icon: "✓" },
					{ value: "few", label: "Few", icon: "🟡" },
					{ value: "swarm", label: "Swarm cells", icon: "🐝" },
					{ value: "supersedure", label: "Supersedure", icon: "👑" },
					{ value: "emergency", label: "Emergency", icon: "⚠️" },
				],
			},
		],
	},
	{
		id: "colony",
		label: "Colony strength",
		icon: "🐝",
		fields: [
			{
				key: "population",
				label: "Population",
				type: "enum",
				options: [
					{ value: "low", label: "Low", icon: "📉" },
					{ value: "normal", label: "Normal", icon: "➡️" },
					{ value: "strong", label: "Strong", icon: "📈" },
					{ value: "booming", label: "Booming", icon: "🔥" },
				],
			},
			{
				key: "temperament",
				label: "Temperament",
				type: "enum",
				legacyColumn: "temperament",
				options: [
					{ value: "calm", label: "Calm", icon: "😌" },
					{ value: "nervous", label: "Nervous", icon: "😬" },
					{ value: "defensive", label: "Defensive", icon: "😤" },
					{ value: "aggressive", label: "Aggressive", icon: "🚨" },
				],
			},
			{
				key: "bearding",
				label: "Bearding",
				type: "enum",
				options: [
					{ value: "none", label: "None", icon: "✓" },
					{ value: "light", label: "Light", icon: "〰️" },
					{ value: "moderate", label: "Moderate", icon: "📊" },
					{ value: "heavy", label: "Heavy", icon: "🔥" },
				],
			},
			{
				key: "robbing",
				label: "Robbing activity",
				type: "enum",
				options: [
					{ value: "none", label: "None", icon: "✓" },
					{ value: "suspected", label: "Suspected", icon: "👀" },
					{ value: "active", label: "Active", icon: "⚔️" },
				],
			},
		],
	},
	{
		id: "stores",
		label: "Stores & flow",
		icon: "🍯",
		fields: [
			{
				key: "honeyStores",
				label: "Honey stores",
				type: "enum",
				options: [
					{ value: "low", label: "Low", icon: "📉" },
					{ value: "adequate", label: "Adequate", icon: "✓" },
					{ value: "surplus", label: "Surplus", icon: "📈" },
				],
			},
			{
				key: "pollenStores",
				label: "Pollen stores",
				type: "enum",
				options: [
					{ value: "low", label: "Low", icon: "📉" },
					{ value: "adequate", label: "Adequate", icon: "✓" },
					{ value: "surplus", label: "Surplus", icon: "📈" },
				],
			},
			{
				key: "nectarFlow",
				label: "Nectar flow",
				type: "enum",
				options: [
					{ value: "none", label: "None", icon: "⏸️" },
					{ value: "light", label: "Light", icon: "💧" },
					{ value: "moderate", label: "Moderate", icon: "🌊" },
					{ value: "strong", label: "Strong", icon: "🌊" },
				],
			},
			{ key: "needDrawnComb", label: "Needs drawn comb", type: "boolean" },
		],
	},
	{
		id: "pests",
		label: "Pests & disease",
		icon: "🦠",
		fields: [
			{
				key: "mites",
				label: "Varroa / mites",
				type: "enum",
				options: [
					{ value: "not-checked", label: "Not checked", icon: "—" },
					{ value: "none", label: "None seen", icon: "✓" },
					{ value: "low", label: "Low", icon: "🟢" },
					{ value: "moderate", label: "Moderate", icon: "🟡" },
					{ value: "high", label: "High", icon: "🔴" },
				],
			},
			{
				key: "varroaDropCount",
				label: "24h sticky-board drop",
				type: "number",
				min: 0,
				max: 500,
				placeholder: "Count (optional)",
			},
			{
				key: "smallHiveBeetle",
				label: "Small hive beetle",
				type: "enum",
				options: [
					{ value: "none", label: "None", icon: "✓" },
					{ value: "seen", label: "Seen", icon: "👀" },
					{ value: "larvae", label: "Larva", icon: "🐛" },
					{ value: "damage", label: "Damage", icon: "🔴" },
				],
			},
			{
				key: "waxMoth",
				label: "Wax moth",
				type: "enum",
				options: [
					{ value: "none", label: "None", icon: "✓" },
					{ value: "seen", label: "Seen", icon: "👀" },
					{ value: "damage", label: "Damage", icon: "🔴" },
				],
			},
			{
				key: "foulbrood",
				label: "Foulbrood",
				type: "enum",
				options: [
					{ value: "none", label: "None", icon: "✓" },
					{ value: "suspected", label: "Suspected", icon: "⚠️" },
					{ value: "confirmed", label: "Confirmed", icon: "🔴" },
				],
			},
			{
				key: "chalkbrood",
				label: "Chalkbrood",
				type: "enum",
				options: [
					{ value: "none", label: "None", icon: "✓" },
					{ value: "mild", label: "Mild", icon: "🟡" },
					{ value: "moderate", label: "Moderate", icon: "🔴" },
				],
			},
			{
				key: "nosema",
				label: "Nosema signs",
				type: "enum",
				options: [
					{ value: "none", label: "None", icon: "✓" },
					{ value: "suspected", label: "Suspected", icon: "⚠️" },
					{ value: "confirmed", label: "Confirmed", icon: "🔴" },
				],
			},
		],
	},
	{
		id: "equipment",
		label: "Equipment & hive body",
		icon: "🧰",
		fields: [
			{
				key: "entranceReducer",
				label: "Entrance reducer",
				type: "enum",
				options: [
					{ value: "on", label: "On", icon: "✓" },
					{ value: "off", label: "Off", icon: "—" },
					{ value: "needed", label: "Needed", icon: "➕" },
				],
			},
			{
				key: "mouseGuard",
				label: "Mouse guard",
				type: "enum",
				options: [
					{ value: "on", label: "On", icon: "✓" },
					{ value: "off", label: "Off", icon: "—" },
					{ value: "needed", label: "Needed", icon: "➕" },
				],
			},
			{
				key: "ventilation",
				label: "Ventilation",
				type: "enum",
				options: [
					{ value: "good", label: "Good", icon: "✓" },
					{ value: "adjust", label: "Adjust", icon: "🔧" },
					{ value: "poor", label: "Poor", icon: "🔴" },
				],
			},
			{
				key: "propolis",
				label: "Propolis buildup",
				type: "enum",
				options: [
					{ value: "normal", label: "Normal", icon: "✓" },
					{ value: "heavy", label: "Heavy", icon: "🟡" },
					{ value: "excessive", label: "Excessive", icon: "🔴" },
				],
			},
			{
				key: "burrComb",
				label: "Burr / bridge comb",
				type: "enum",
				options: [
					{ value: "none", label: "None", icon: "✓" },
					{ value: "minor", label: "Minor", icon: "🟡" },
					{ value: "major", label: "Major", icon: "🔴" },
				],
			},
			{
				key: "moisture",
				label: "Moisture / condensation",
				type: "enum",
				options: [
					{ value: "dry", label: "Dry", icon: "✓" },
					{ value: "damp", label: "Damp", icon: "💧" },
					{ value: "wet", label: "Wet", icon: "🔴" },
				],
			},
		],
	},
	{
		id: "actions",
		label: "Follow-up actions",
		icon: "📋",
		fields: [
			{
				key: "superSpace",
				label: "Super space",
				type: "enum",
				options: [
					{ value: "add", label: "Add supers", icon: "⬆️" },
					{ value: "adequate", label: "Adequate", icon: "✓" },
					{ value: "remove", label: "Remove / consolidate", icon: "⬇️" },
				],
			},
			{
				key: "feeding",
				label: "Feeding",
				type: "enum",
				options: [
					{ value: "none", label: "None", icon: "—" },
					{ value: "syrup", label: "Syrup", icon: "🍯" },
					{ value: "pollen-patties", label: "Pollen patties", icon: "🌼" },
					{ value: "both", label: "Both", icon: "➕" },
				],
			},
			{ key: "requeenNeeded", label: "Requeen needed", type: "boolean" },
			{ key: "treatmentNeeded", label: "Treatment needed", type: "boolean" },
			{ key: "splitCandidate", label: "Split candidate", type: "boolean" },
			{ key: "combineCandidate", label: "Combine candidate", type: "boolean" },
		],
	},
];

export const INSPECTION_FIELDS = INSPECTION_CATEGORIES.flatMap((c) => c.fields);

export function getFieldDef(key: string): InspectionFieldDef | undefined {
	return INSPECTION_FIELDS.find((f) => f.key === key);
}
