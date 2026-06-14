/** @typedef {{ value: string; label: string; meta?: string }} ChipItem */
/** @typedef {{ id: string; name: string; description?: string }} PlaybookItem */

export const PLAYBOOK_ICONS = {
	"split-install": "🏠",
	"mite-treatment": "🧪",
	"honey-harvest": "🍯",
	"routine-inspection": "🔍",
	"super-add": "⬆️",
	"super-remove": "⬇️",
	"brood-box-add": "📦",
};

export const QUEEN_MARK_COLORS = [
	{ value: "", label: "None", color: "transparent" },
	{ value: "blue", label: "Blue", color: "#4169E1" },
	{ value: "white", label: "White", color: "#f0ece4" },
	{ value: "yellow", label: "Yellow", color: "#FFD700" },
	{ value: "red", label: "Red", color: "#DC143C" },
	{ value: "green", label: "Green", color: "#228B22" },
];

export const TREATMENT_PRODUCTS = [
	{ value: "apivar", label: "Apivar", hint: "Strips · 42 days", icon: "💊" },
	{ value: "formic-pro", label: "Formic Pro", hint: "Vapor · 21 days", icon: "🌫️" },
	{ value: "oxalic", label: "Oxalic acid", hint: "Dribble / vapor", icon: "💧" },
];

/**
 * @param {HTMLElement} container
 * @param {{ items: ChipItem[]; value?: string; onChange?: (value: string) => void; ariaLabel?: string; emptyLabel?: string }} opts
 */
export function createChipPicker(container, { items, value = "", onChange, ariaLabel = "Choose option", emptyLabel = "No options" }) {
	let current = value;

	function render() {
		container.className = "chip-scroll";
		container.setAttribute("role", "listbox");
		container.setAttribute("aria-label", ariaLabel);

		if (!items.length) {
			container.innerHTML = `<span class="chip-empty">${emptyLabel}</span>`;
			return;
		}

		container.innerHTML = items
			.map(
				(item) => `
			<button type="button" class="chip${item.value === current ? " chip-active" : ""}"
				role="option" aria-selected="${item.value === current}"
				data-value="${item.value}">
				${item.label?.trim() || item.value || "—"}
			</button>`,
			)
			.join("");

		container.querySelectorAll(".chip").forEach((btn) => {
			btn.addEventListener("click", () => {
				current = btn.dataset.value ?? "";
				render();
				onChange?.(current);
			});
		});
	}

	render();

	return {
		getValue: () => current,
		setValue: (v) => {
			current = v;
			render();
		},
		setItems: (next) => {
			items = next;
			if (!items.length) {
				current = "";
			} else if (!items.some((i) => i.value === current)) {
				current = items[0]?.value ?? "";
			}
			render();
		},
	};
}

/**
 * @param {HTMLElement} container
 * @param {{ playbooks: PlaybookItem[]; value?: string; onChange?: (value: string) => void }} opts
 */
export function createTaskPicker(container, { playbooks, value = "", onChange }) {
	let current = value || playbooks[0]?.id || "";

	function render() {
		container.className = "task-grid";
		container.setAttribute("role", "listbox");
		container.setAttribute("aria-label", "Choose task");
		container.innerHTML = playbooks
			.map(
				(p) => `
			<button type="button" class="task-card${p.id === current ? " task-card-active" : ""}"
				role="option" aria-selected="${p.id === current}" data-value="${p.id}">
				<span class="task-icon" aria-hidden="true">${PLAYBOOK_ICONS[p.id] ?? "📋"}</span>
				<span class="task-name">${p.name}</span>
			</button>`,
			)
			.join("");

		container.querySelectorAll(".task-card").forEach((btn) => {
			btn.addEventListener("click", () => {
				current = btn.dataset.value ?? "";
				render();
				onChange?.(current);
			});
		});
	}

	render();

	return {
		getValue: () => current,
		setValue: (v) => {
			current = v;
			render();
		},
		setPlaybooks: (next) => {
			playbooks = next;
			if (!playbooks.some((p) => p.id === current)) current = playbooks[0]?.id ?? "";
			render();
		},
	};
}

/**
 * @param {HTMLElement} container
 * @param {{ options: { value: string; label: string; icon?: string }[]; value?: string; onChange?: (value: string) => void; allowEmpty?: boolean }} opts
 */
export function createSegmented(container, { options, value = "", onChange, allowEmpty = true }) {
	let current = value;

	function render() {
		container.className = "segmented";
		container.setAttribute("role", "group");
		container.innerHTML = options
			.map(
				(opt) => `
			<button type="button" class="segment${opt.value === current ? " segment-active" : ""}"
				data-value="${opt.value}" aria-pressed="${opt.value === current}">
				${opt.icon ? `<span class="segment-icon" aria-hidden="true">${opt.icon}</span>` : ""}
				${opt.label}
			</button>`,
			)
			.join("");

		if (allowEmpty) {
			const clear = document.createElement("button");
			clear.type = "button";
			clear.className = "segment segment-clear";
			clear.textContent = "Clear";
			clear.hidden = !current;
			clear.addEventListener("click", () => {
				current = "";
				render();
				onChange?.("");
			});
			container.appendChild(clear);
		}

		container.querySelectorAll(".segment:not(.segment-clear)").forEach((btn) => {
			btn.addEventListener("click", () => {
				const v = btn.dataset.value ?? "";
				current = current === v && allowEmpty ? "" : v;
				render();
				onChange?.(current);
			});
		});
	}

	render();

	return {
		getValue: () => current,
		setValue: (v) => {
			current = v;
			render();
		},
	};
}

/**
 * @param {HTMLElement} container
 * @param {{ label?: string; min?: number; max?: number; value?: number; step?: number; onChange?: (value: number) => void; dataKey?: string }} opts
 */
export function createStepper(container, { label, min = 0, max = 99, value = 0, step = 1, onChange, dataKey }) {
	let current = value;
	if (dataKey) container.dataset.key = dataKey;

	function render() {
		container.className = "stepper";
		if (label) {
			container.innerHTML = `<span class="stepper-label">${label}</span>`;
		} else {
			container.innerHTML = "";
		}
		const row = document.createElement("div");
		row.className = "stepper-row";
		row.innerHTML = `
			<button type="button" class="btn-counter stepper-minus" aria-label="Decrease">−</button>
			<span class="stepper-value" aria-live="polite">${formatValue(current)}</span>
			<button type="button" class="btn-counter stepper-plus" aria-label="Increase">+</button>`;
		container.appendChild(row);

		row.querySelector(".stepper-minus")?.addEventListener("click", () => {
			const next = roundStep(current - step, step);
			if (next < min) return;
			current = next;
			render();
			onChange?.(current);
		});
		row.querySelector(".stepper-plus")?.addEventListener("click", () => {
			const next = roundStep(current + step, step);
			if (next > max) return;
			current = next;
			render();
			onChange?.(current);
		});
	}

	render();

	return {
		getValue: () => current,
		setValue: (v) => {
			current = clamp(roundStep(v, step), min, max);
			render();
		},
	};
}

/**
 * @param {HTMLElement} container
 * @param {{ colors?: typeof QUEEN_MARK_COLORS; value?: string; onChange?: (value: string) => void }} opts
 */
export function createSwatches(container, { colors = QUEEN_MARK_COLORS, value = "", onChange }) {
	let current = value;

	function render() {
		container.className = "swatch-row";
		container.setAttribute("role", "listbox");
		container.setAttribute("aria-label", "Queen mark color");
		container.innerHTML = colors
			.map(
				(c) => `
			<button type="button" class="swatch${c.value === current ? " swatch-active" : ""}${!c.value ? " swatch-none" : ""}"
				role="option" aria-selected="${c.value === current}" aria-label="${c.label}"
				data-value="${c.value}" title="${c.label}">
				<span class="swatch-dot" style="--swatch:${c.color}"></span>
			</button>`,
			)
			.join("");

		container.querySelectorAll(".swatch").forEach((btn) => {
			btn.addEventListener("click", () => {
				current = btn.dataset.value ?? "";
				render();
				onChange?.(current);
			});
		});
	}

	render();

	return {
		getValue: () => current,
		setValue: (v) => {
			current = v;
			render();
		},
	};
}

/**
 * @param {HTMLElement} container
 * @param {{ products?: typeof TREATMENT_PRODUCTS; value?: string; onChange?: (value: string) => void }} opts
 */
export function createProductCards(container, { products = TREATMENT_PRODUCTS, value = products[0]?.value ?? "", onChange }) {
	let current = value;

	function render() {
		container.className = "product-grid";
		container.setAttribute("role", "listbox");
		container.setAttribute("aria-label", "Treatment product");
		container.innerHTML = products
			.map(
				(p) => `
			<button type="button" class="product-card${p.value === current ? " product-card-active" : ""}"
				role="option" aria-selected="${p.value === current}" data-value="${p.value}">
				<span class="product-icon" aria-hidden="true">${p.icon}</span>
				<span class="product-label">${p.label}</span>
				<span class="product-hint">${p.hint}</span>
			</button>`,
			)
			.join("");

		container.querySelectorAll(".product-card").forEach((btn) => {
			btn.addEventListener("click", () => {
				current = btn.dataset.value ?? "";
				render();
				onChange?.(current);
			});
		});
	}

	render();

	return {
		getValue: () => current,
		setValue: (v) => {
			current = v;
			render();
		},
	};
}

/**
 * @param {HTMLElement} container
 * @param {{ label: string; checked?: boolean; onChange?: (checked: boolean) => void }} opts
 */
export function createTogglePill(container, { label, checked = false, onChange }) {
	let current = checked;

	function render() {
		container.className = "toggle-pill";
		container.innerHTML = `
			<button type="button" class="toggle-pill-btn${current ? " toggle-pill-on" : ""}"
				role="switch" aria-checked="${current}">
				<span class="toggle-pill-knob"></span>
				<span class="toggle-pill-label">${label}</span>
			</button>`;

		container.querySelector(".toggle-pill-btn")?.addEventListener("click", () => {
			current = !current;
			render();
			onChange?.(current);
		});
	}

	render();

	return {
		getChecked: () => current,
		setChecked: (v) => {
			current = v;
			render();
		},
	};
}

function clamp(n, min, max) {
	return Math.min(max, Math.max(min, n));
}

function roundStep(n, step) {
	if (step >= 1) return Math.round(n);
	const decimals = String(step).split(".")[1]?.length ?? 0;
	return Number(n.toFixed(decimals));
}

function formatValue(n) {
	return Number.isInteger(n) ? String(n) : n.toFixed(1);
}
