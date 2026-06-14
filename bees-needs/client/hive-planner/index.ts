import { HiveScene } from "./HiveScene";
import type { HiveComponentSelection } from "./componentDetails";
import { computeHiveDelta, hasChanges, resolveTaskFromDelta } from "./delta";
import { renderFallback2d } from "./fallback2d";
import type { InspectionSnapshot } from "./superHealth";
import type { GearItem, HiveConfig, HivePlannerHandle, HivePlannerOptions, Site, SuggestedTask } from "./types";
import {
	createChipPicker,
	createSwatches,
	createTogglePill,
} from "../../public/ui-controls.js";

function vibrate() {
	if ("vibrate" in navigator) navigator.vibrate(10);
}

function cloneConfig(c: HiveConfig): HiveConfig {
	return { ...c };
}

export function mountHivePlanner(root: HTMLElement, options: HivePlannerOptions): HivePlannerHandle {
	let sites = [...options.sites];
	let siteId = options.initialSiteId ?? sites[0]?.id ?? "";
	let hiveIndex = options.initialHiveIndex ?? 0;
	let showGhost = true;
	let scene: HiveScene | null = null;
	let useFallback = prefersFallback();

	const current = (): HiveConfig => cloneConfig(sites.find((s) => s.id === siteId)?.hives[hiveIndex] ?? {
		deepBroodBoxes: 1,
		honeySupers: 0,
		framesPerBox: 10,
	});

	let target = cloneConfig(current());
	let suggested: SuggestedTask | null = null;
	let gearPreview: GearItem[] = [];
	let latestInspection: InspectionSnapshot | null = null;
	const hideContextPickers = options.hideContextPickers ?? false;

	root.innerHTML = `
		<div class="hive-planner">
			${hideContextPickers ? "" : `
			<div class="card hive-controls-top">
				<div class="field">
					<span>Site</span>
					<div id="hp-site"></div>
				</div>
				<div class="field">
					<span>Hive</span>
					<div id="hp-hive"></div>
				</div>
				<div class="field">
					<div id="hp-ghost"></div>
				</div>
			</div>`}
			<div class="hive-viewport" id="hp-viewport"></div>
			<div class="card hive-controls-stack">
				<div class="stack-card-header">
					<h2>Stack</h2>
					${hideContextPickers ? `<div id="hp-ghost"></div>` : ""}
				</div>
				<div class="stack-btns">
					<div class="stack-btn-group">
						<span>Deep brood boxes</span>
						<div>
							<button type="button" class="btn-counter" data-action="deep-" aria-label="Remove deep box">−</button>
							<span id="hp-deep-count">0</span>
							<button type="button" class="btn-counter" data-action="deep+" aria-label="Add deep box">+</button>
						</div>
					</div>
					<div class="stack-btn-group">
						<span>Honey supers</span>
						<div>
							<button type="button" class="btn-counter" data-action="super-" aria-label="Remove super">−</button>
							<span id="hp-super-count">0</span>
							<button type="button" class="btn-counter" data-action="super+" aria-label="Add super">+</button>
						</div>
					</div>
				</div>
				<p id="hp-task-label" class="hive-task-label"></p>
				<div class="queen-fields">
					<label class="field">
						<span>Queen year</span>
						<input type="number" id="hp-queen-year" min="2000" max="2099" placeholder="e.g. 2024">
					</label>
					<div class="field">
						<span>Mark color</span>
						<div id="hp-queen-mark"></div>
					</div>
					<label class="field">
						<span>Queen notes</span>
						<input type="text" id="hp-queen-notes" placeholder="Source, lineage…">
					</label>
				</div>
			</div>
			<div class="card" id="hp-gear-card" hidden>
				<h2>Gear preview</h2>
				<ul id="hp-gear-list" class="gear-list"></ul>
			</div>
			<button type="button" id="hp-add-plan" class="btn btn-primary">Add to day plan</button>
			<button type="button" id="hp-save-hive" class="btn btn-secondary">Save hive state</button>
		</div>`;

	const viewport = root.querySelector("#hp-viewport") as HTMLElement;
	const sitePickerEl = root.querySelector("#hp-site") as HTMLElement | null;
	const hivePickerEl = root.querySelector("#hp-hive") as HTMLElement | null;
	const ghostToggleEl = root.querySelector("#hp-ghost") as HTMLElement;
	const deepCountEl = root.querySelector("#hp-deep-count") as HTMLElement;
	const superCountEl = root.querySelector("#hp-super-count") as HTMLElement;
	const taskLabelEl = root.querySelector("#hp-task-label") as HTMLElement;
	const gearCard = root.querySelector("#hp-gear-card") as HTMLElement;
	const gearList = root.querySelector("#hp-gear-list") as HTMLElement;
	const queenYearInput = root.querySelector("#hp-queen-year") as HTMLInputElement;
	const queenMarkEl = root.querySelector("#hp-queen-mark") as HTMLElement;
	const queenNotesInput = root.querySelector("#hp-queen-notes") as HTMLInputElement;

	const sitePicker = sitePickerEl
		? createChipPicker(sitePickerEl, {
				items: sites.map((s) => ({ value: s.id, label: s.name })),
				value: siteId,
				ariaLabel: "Choose site",
				onChange: (id) => {
					siteId = id;
					hiveIndex = 0;
					updateHivePicker();
					resetTargetFromCurrent();
				},
			})
		: null;

	const hivePicker = hivePickerEl
		? createChipPicker(hivePickerEl, {
				items: [],
				ariaLabel: "Choose hive",
				emptyLabel: "No hives at this site",
				onChange: (idx) => {
					hiveIndex = Number(idx);
					resetTargetFromCurrent();
				},
			})
		: null;

	const ghostToggle = createTogglePill(ghostToggleEl, {
		label: "Show before/after",
		checked: showGhost,
		onChange: (checked) => {
			showGhost = checked;
			scene?.setShowGhost(showGhost);
			renderViewport();
		},
	});

	const queenMarkPicker = createSwatches(queenMarkEl, {
		value: target.queenMark ?? "",
		onChange: () => syncQueenFromInputs(),
	});

	function updateHivePicker() {
		const site = sites.find((s) => s.id === siteId);
		const hives = site?.hives ?? [];
		if (hiveIndex >= hives.length) hiveIndex = 0;
		hivePicker?.setItems(
			hives.map((_, i) => ({ value: String(i), label: `Hive ${i + 1}` })),
		);
		hivePicker?.setValue(String(hiveIndex));
	}

	function populateSiteSelect() {
		sitePicker?.setItems(sites.map((s) => ({ value: s.id, label: s.name })));
		sitePicker?.setValue(siteId);
		updateHivePicker();
	}

	function clearSelection() {
		scene?.clearFocus();
		viewport.querySelectorAll(".stack-block--selected").forEach((el) => {
			el.classList.remove("stack-block--selected");
		});
	}

	function onComponentSelect(selection: HiveComponentSelection | null) {
		if (!selection) {
			clearSelection();
			return;
		}
		vibrate();
	}

	async function refreshInspectionContext() {
		try {
			const rows = (await options.fetchJson(
				`/api/inspections?siteId=${siteId}&hiveIndex=${hiveIndex}&limit=1`,
			)) as Array<InspectionSnapshot & { observations?: Record<string, unknown> }>;
			const row = rows[0];
			if (!row) {
				latestInspection = null;
			} else {
				const obs = row.observations ?? {};
				latestInspection = {
					queenSeen: row.queenSeen,
					broodPattern: row.broodPattern,
					temperament: row.temperament,
					inspectedAt: row.inspectedAt,
					notes: row.notes,
					queenCells: typeof obs.queenCells === "string" ? obs.queenCells : null,
					population: typeof obs.population === "string" ? obs.population : null,
					honeyStores: typeof obs.honeyStores === "string" ? obs.honeyStores : null,
					mites: typeof obs.mites === "string" ? obs.mites : null,
					varroaDropCount: typeof obs.varroaDropCount === "number" ? obs.varroaDropCount : null,
					foulbrood: typeof obs.foulbrood === "string" ? obs.foulbrood : null,
					requeenNeeded: Boolean(obs.requeenNeeded),
					treatmentNeeded: Boolean(obs.treatmentNeeded),
					robbing: typeof obs.robbing === "string" ? obs.robbing : null,
				};
			}
		} catch {
			latestInspection = null;
		}
		scene?.setHealthContext(siteId, hiveIndex, latestInspection);
	}

	function resetTargetFromCurrent() {
		clearSelection();
		target = cloneConfig(current());
		updateUI();
	}

	function updateCounts() {
		deepCountEl.textContent = String(target.deepBroodBoxes);
		superCountEl.textContent = String(target.honeySupers);
		queenYearInput.value = target.queenYear != null ? String(target.queenYear) : "";
		queenMarkPicker.setValue(target.queenMark ?? "");
		queenNotesInput.value = target.queenNotes ?? "";
	}

	function syncQueenFromInputs() {
		const yearVal = queenYearInput.value.trim();
		target.queenYear = yearVal ? Number(yearVal) : null;
		target.queenMark = queenMarkPicker.getValue() || null;
		target.queenNotes = queenNotesInput.value.trim() || null;
	}

	queenYearInput.addEventListener("change", () => {
		syncQueenFromInputs();
	});
	queenNotesInput.addEventListener("change", syncQueenFromInputs);

	function renderViewport() {
		const cur = current();
		if (useFallback) {
			scene?.dispose();
			scene = null;
			viewport.querySelector(".hive-fallback-wrap")?.remove();
			const fb = document.createElement("div");
			fb.className = "hive-fallback-wrap";
			viewport.appendChild(fb);
			renderFallback2d(fb, cur, target, showGhost, onComponentSelect);
		} else {
			const fb = viewport.querySelector(".hive-fallback-wrap");
			fb?.remove();
			if (!scene) {
				scene = new HiveScene(viewport, onComponentSelect);
			}
			scene.setHealthContext(siteId, hiveIndex, latestInspection);
			scene.setShowGhost(showGhost);
			scene.setStacks(cur, target);
		}
	}

	async function updateGearPreview() {
		const delta = computeHiveDelta(current(), target);
		suggested = resolveTaskFromDelta(delta, current());
		if (!suggested) {
			taskLabelEl.textContent = "";
			gearCard.hidden = true;
			return;
		}

		taskLabelEl.textContent = hasChanges(delta)
			? `Suggested: ${suggested.label}`
			: "No structural changes — routine inspection";

		try {
			const result = (await options.fetchJson("/api/calculate", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					siteId,
					playbookId: suggested.playbookId,
					variables: suggested.variables,
				}),
			})) as { gear: GearItem[] };

			gearPreview = result.gear;
			gearCard.hidden = false;
			gearList.innerHTML = gearPreview
				.map(
					(item) => `
				<li class="gear-item">
					<div>
						<div>${item.name}</div>
						<div class="gear-cat">${item.category}</div>
					</div>
					<span class="gear-qty">${item.quantity}${item.unit ? ` ${item.unit}` : ""}</span>
				</li>`,
				)
				.join("");
		} catch {
			gearCard.hidden = true;
		}
	}

	function updateUI() {
		updateCounts();
		void refreshInspectionContext();
		renderViewport();
		void updateGearPreview();
	}

	function adjustStack(field: "deepBroodBoxes" | "honeySupers", delta: number) {
		const next = target[field] + delta;
		if (field === "deepBroodBoxes" && next < 0) return;
		if (field === "honeySupers" && next < 0) return;
		if (next > 10) return;
		clearSelection();
		target[field] = next;
		vibrate();
		scene?.markInteracting(true);
		setTimeout(() => scene?.markInteracting(false), 300);
		updateUI();
	}

	root.querySelectorAll(".btn-counter").forEach((btn) => {
		btn.addEventListener("click", () => {
			const action = (btn as HTMLElement).dataset.action;
			if (action === "deep+") adjustStack("deepBroodBoxes", 1);
			if (action === "deep-") adjustStack("deepBroodBoxes", -1);
			if (action === "super+") adjustStack("honeySupers", 1);
			if (action === "super-") adjustStack("honeySupers", -1);
		});
	});

	root.querySelector("#hp-add-plan")?.addEventListener("click", async () => {
		if (!suggested) return;
		await options.onAddToPlan({
			siteId,
			playbookId: suggested.playbookId,
			variables: suggested.variables,
		});
		await saveHiveState();
	});

	root.querySelector("#hp-save-hive")?.addEventListener("click", () => {
		void saveHiveState();
	});

	async function saveHiveState() {
		syncQueenFromInputs();
		const updated = (await options.fetchJson(`/api/sites/${siteId}/hives/${hiveIndex}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(target),
		})) as Site;

		sites = sites.map((s) => (s.id === siteId ? updated : s));
		options.onSitesUpdated(sites);
		target = cloneConfig(current());
		updateUI();
	}

	populateSiteSelect();
	updateUI();

	return {
		unmount() {
			scene?.dispose();
			scene = null;
			root.innerHTML = "";
		},
		openHive(newSiteId: string, newHiveIndex: number) {
			siteId = newSiteId;
			hiveIndex = newHiveIndex;
			populateSiteSelect();
			resetTargetFromCurrent();
		},
	};
}

function prefersFallback(): boolean {
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
	try {
		const canvas = document.createElement("canvas");
		return !canvas.getContext("webgl") && !canvas.getContext("webgl2");
	} catch {
		return true;
	}
}
