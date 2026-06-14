import {
	createChipPicker,
	createSegmented,
	createStepper,
	createTogglePill,
} from "./ui-controls.js";

const CONCERN_VALUES = new Set([
	"spotty",
	"drone-laying",
	"low",
	"defensive",
	"aggressive",
	"suspected",
	"active",
	"moderate",
	"high",
	"confirmed",
	"major",
	"wet",
	"needed",
	"swarm",
	"emergency",
	"larvae",
	"damage",
]);

function escapeHtml(text) {
	return String(text)
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");
}

function optionLabel(field, value) {
	if (!value) return null;
	const opt = field.options?.find((o) => o.value === value);
	return opt ? `${opt.icon ? opt.icon + " " : ""}${opt.label}` : value;
}

/**
 * @param {HTMLElement} root
 * @param {{ categories: Array<{ id: string; label: string; icon: string; fields: Array<{ key: string; label: string; type: string; options?: Array<{ value: string; label: string; icon?: string }>; min?: number; max?: number }> }> }} opts
 */
export function mountInspectionForm(root, { categories }) {
	/** @type {Map<string, { type: string; getValue: () => unknown; setValue?: (v: unknown) => void; reset?: () => void }>} */
	const controls = new Map();

	root.innerHTML = categories
		.map(
			(cat, i) => `
		<details class="inspection-category" ${i === 0 ? "open" : ""}>
			<summary>${cat.icon} ${cat.label} <span class="inspection-category-count">${cat.fields.length} points</span></summary>
			<div class="inspection-category-body">
				${cat.fields
					.map((field) => {
						if (field.type === "boolean") {
							return `<div class="field inspection-toggle-field" data-key="${field.key}"><div id="insp-${field.key}"></div></div>`;
						}
						if (field.type === "number") {
							return `
							<div class="field" data-key="${field.key}">
								<span>${field.label}</span>
								<div id="insp-${field.key}"></div>
							</div>`;
						}
						const useSegmented = (field.options?.length ?? 0) <= 4;
						return `
						<div class="field" data-key="${field.key}">
							<span>${field.label}</span>
							<div id="insp-${field.key}" class="${useSegmented ? "insp-segmented" : "insp-chips"}"></div>
						</div>`;
					})
					.join("")}
			</div>
		</details>`,
		)
		.join("");

	for (const cat of categories) {
		for (const field of cat.fields) {
			const el = root.querySelector(`#insp-${field.key}`);
			if (!el) continue;

			if (field.type === "boolean") {
				const toggle = createTogglePill(el, { label: field.label, checked: false });
				controls.set(field.key, {
					type: "boolean",
					getValue: () => toggle.getChecked(),
					setValue: (v) => toggle.setChecked(Boolean(v)),
					reset: () => toggle.setChecked(false),
				});
				continue;
			}

			if (field.type === "number") {
				const stepper = createStepper(el, {
					label: field.label,
					min: field.min ?? 0,
					max: field.max ?? 999,
					value: 0,
				});
				controls.set(field.key, {
					type: "number",
					getValue: () => {
						const v = stepper.getValue();
						return v > 0 ? v : null;
					},
					setValue: (v) => stepper.setValue(Number(v) || 0),
					reset: () => stepper.setValue(0),
				});
				continue;
			}

			const options = field.options ?? [];
			if (options.length <= 4) {
				const segmented = createSegmented(el, {
					options,
					allowEmpty: true,
				});
				controls.set(field.key, {
					type: "enum",
					getValue: () => segmented.getValue() || null,
					setValue: (v) => segmented.setValue(v ? String(v) : ""),
					reset: () => segmented.setValue(""),
				});
			} else {
				const picker = createChipPicker(el, {
					items: options.map((o) => ({
						value: o.value,
						label: `${o.icon ? o.icon + " " : ""}${o.label}`,
					})),
					ariaLabel: field.label,
				});
				controls.set(field.key, {
					type: "enum",
					getValue: () => picker.getValue() || null,
					setValue: (v) => picker.setValue(v ? String(v) : ""),
					reset: () => picker.setValue(""),
				});
			}
		}
	}

	return {
		getObservations() {
			/** @type {Record<string, boolean | string | number | null>} */
			const observations = {};
			for (const [key, control] of controls) {
				const value = control.getValue();
				if (value === null || value === undefined || value === "") continue;
				observations[key] = /** @type {boolean | string | number} */ (value);
			}
			return observations;
		},
		reset() {
			for (const control of controls.values()) {
				control.reset?.();
			}
		},
	};
}

/**
 * @param {{ queenSeen?: boolean; broodPattern?: string | null; temperament?: string | null; observations?: Record<string, unknown>; notes?: string | null; inspectedAt: string }} inspection
 * @param {Array<{ fields: Array<{ key: string; label: string; type: string; options?: Array<{ value: string; label: string; icon?: string }> }> }>} categories
 */
export function formatInspectionSummary(inspection, categories) {
	const obs = { ...(inspection.observations ?? {}), ...inspection };
	const parts = [];
	if (obs.queenSeen) parts.push("Queen ✓");
	else if (obs.queenSeen === false) parts.push("No queen seen");
	if (obs.broodPattern) parts.push(String(obs.broodPattern));
	if (obs.temperament) parts.push(String(obs.temperament));

	const flags = [];
	for (const cat of categories) {
		for (const field of cat.fields) {
			const value = obs[field.key];
			if (value === undefined || value === null || value === "" || value === false) continue;
			if (field.type === "boolean" && value === true) {
				if (!["queenSeen", "requeenNeeded", "treatmentNeeded"].includes(field.key)) {
					flags.push(field.label);
				}
				continue;
			}
			if (field.type === "enum" && typeof value === "string") {
				if (CONCERN_VALUES.has(value) || (field.key === "queenCells" && value !== "none")) {
					const label = optionLabel(field, value);
					if (label) flags.push(`${field.label}: ${label}`);
				}
			}
			if (field.type === "number" && typeof value === "number" && value >= 30) {
				flags.push(`${field.label}: ${value}`);
			}
		}
	}

	if (obs.requeenNeeded) flags.push("Requeen needed");
	if (obs.treatmentNeeded) flags.push("Treatment needed");
	if (obs.splitCandidate) flags.push("Split candidate");

	const headline = parts.length ? parts.join(" · ") : "Inspection logged";
	const flagLine = flags.length ? flags.slice(0, 4).join(" · ") : "";
	return { headline, flagLine };
}

export function renderInspectionListItem(inspection, categories) {
	const { headline, flagLine } = formatInspectionSummary(inspection, categories);
	return `
		<li class="inspection-item">
			<strong>${escapeHtml(new Date(inspection.inspectedAt).toLocaleDateString())}</strong>
			<span>${escapeHtml(headline)}</span>
			${flagLine ? `<span class="inspection-flags">${escapeHtml(flagLine)}</span>` : ""}
			${inspection.notes ? `<p class="hint">${escapeHtml(inspection.notes)}</p>` : ""}
		</li>`;
}
