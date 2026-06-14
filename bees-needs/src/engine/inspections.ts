import { getFieldDef, INSPECTION_FIELDS } from "../data/inspection-points";
import type { Inspection, InspectionObservations } from "../types";

export interface CreateInspectionInput {
	siteId: string;
	hiveIndex: number;
	inspectedAt?: string;
	queenSeen?: boolean;
	broodPattern?: string | null;
	temperament?: string | null;
	observations?: InspectionObservations | null;
	notes?: string | null;
	planDate?: string | null;
}

function isUnset(value: unknown): boolean {
	return value === undefined || value === null || value === "";
}

export function normalizeInspectionInput(input: CreateInspectionInput): {
	queenSeen: boolean;
	broodPattern: string | null;
	temperament: string | null;
	observations: InspectionObservations;
} {
	const observations: InspectionObservations = { ...(input.observations ?? {}) };

	if (input.queenSeen !== undefined) observations.queenSeen = input.queenSeen;
	if (input.broodPattern !== undefined && input.broodPattern !== null) {
		observations.broodPattern = input.broodPattern;
	}
	if (input.temperament !== undefined && input.temperament !== null) {
		observations.temperament = input.temperament;
	}

	for (const field of INSPECTION_FIELDS) {
		const value = observations[field.key];
		if (field.type === "boolean" && value !== undefined) {
			observations[field.key] = Boolean(value);
		}
		if (field.type === "number" && value !== undefined && value !== null && value !== "") {
			observations[field.key] = Number(value);
		}
		if (field.type === "enum" && value === "") {
			delete observations[field.key];
		}
	}

	const queenSeen = Boolean(observations.queenSeen);
	const broodPattern =
		typeof observations.broodPattern === "string" ? observations.broodPattern : null;
	const temperament =
		typeof observations.temperament === "string" ? observations.temperament : null;

	return { queenSeen, broodPattern, temperament, observations };
}

export function validateInspection(input: CreateInspectionInput): string | null {
	if (!input.siteId?.trim()) return "siteId is required";
	if (typeof input.hiveIndex !== "number" || input.hiveIndex < 0) return "hiveIndex must be >= 0";

	const { observations } = normalizeInspectionInput(input);

	for (const [key, value] of Object.entries(observations)) {
		if (isUnset(value)) continue;

		const field = getFieldDef(key);
		if (!field) return `Unknown observation field: ${key}`;

		if (field.type === "boolean" && typeof value !== "boolean") {
			return `${field.label} must be true or false`;
		}

		if (field.type === "enum") {
			if (typeof value !== "string") return `${field.label} must be a choice`;
			const allowed = field.options?.map((o) => o.value) ?? [];
			if (!allowed.includes(value)) {
				return `${field.label} must be one of: ${allowed.join(", ")}`;
			}
		}

		if (field.type === "number") {
			const num = Number(value);
			if (!Number.isFinite(num)) return `${field.label} must be a number`;
			if (field.min != null && num < field.min) return `${field.label} must be >= ${field.min}`;
			if (field.max != null && num > field.max) return `${field.label} must be <= ${field.max}`;
		}
	}

	return null;
}

function parseObservationsJson(raw: string | null): InspectionObservations {
	if (!raw) return {};
	try {
		const parsed = JSON.parse(raw) as InspectionObservations;
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}

export function mapInspectionRow(row: {
	id: string;
	site_id: string;
	hive_index: number;
	inspected_at: string;
	queen_seen: number;
	brood_pattern: string | null;
	temperament: string | null;
	notes: string | null;
	plan_date: string | null;
	created_at: string;
	observations?: string | null;
}): Inspection {
	const fromJson = parseObservationsJson(row.observations ?? null);
	const observations: InspectionObservations = { ...fromJson };

	if (observations.queenSeen === undefined) observations.queenSeen = row.queen_seen === 1;
	if (observations.broodPattern === undefined && row.brood_pattern) {
		observations.broodPattern = row.brood_pattern;
	}
	if (observations.temperament === undefined && row.temperament) {
		observations.temperament = row.temperament;
	}

	return {
		id: row.id,
		siteId: row.site_id,
		hiveIndex: row.hive_index,
		inspectedAt: row.inspected_at,
		queenSeen: Boolean(observations.queenSeen),
		broodPattern: typeof observations.broodPattern === "string" ? observations.broodPattern : null,
		temperament: typeof observations.temperament === "string" ? observations.temperament : null,
		observations,
		notes: row.notes,
		planDate: row.plan_date,
		createdAt: row.created_at,
	};
}

export function inspectionSummaryFlags(observations: InspectionObservations): string[] {
	const flags: string[] = [];
	const obs = observations;

	if (obs.queenCells && obs.queenCells !== "none") {
		flags.push(`Queen cells: ${obs.queenCells}`);
	}
	if (obs.broodPattern === "drone-laying") flags.push("Drone-laying pattern");
	if (obs.population === "low") flags.push("Low population");
	if (obs.temperament === "aggressive" || obs.temperament === "defensive") {
		flags.push("Defensive colony");
	}
	if (obs.robbing === "active") flags.push("Active robbing");
	if (obs.honeyStores === "low") flags.push("Low honey stores");
	if (obs.mites === "high" || obs.mites === "moderate") flags.push(`Mites: ${obs.mites}`);
	if (typeof obs.varroaDropCount === "number" && obs.varroaDropCount >= 30) {
		flags.push(`High mite drop (${obs.varroaDropCount}/24h)`);
	}
	if (obs.foulbrood === "suspected" || obs.foulbrood === "confirmed") {
		flags.push("Foulbrood concern");
	}
	if (obs.requeenNeeded) flags.push("Requeen needed");
	if (obs.treatmentNeeded) flags.push("Treatment needed");
	if (obs.splitCandidate) flags.push("Split candidate");

	return flags;
}
