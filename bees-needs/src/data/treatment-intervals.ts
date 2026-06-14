export const TREATMENT_INTERVALS_DAYS: Record<string, number> = {
	apivar: 42,
	"formic-pro": 21,
	oxalic: 90,
};

export function nextDueDate(product: string, appliedAt: string): string | null {
	const days = TREATMENT_INTERVALS_DAYS[product];
	if (!days) return null;
	const d = new Date(appliedAt);
	d.setUTCDate(d.getUTCDate() + days);
	return d.toISOString().slice(0, 10);
}

export const TREATMENT_PRODUCTS = [
	{ id: "apivar", label: "Apivar strips" },
	{ id: "formic-pro", label: "Formic Pro" },
	{ id: "oxalic", label: "Oxalic acid dribble" },
] as const;
