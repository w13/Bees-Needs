import { mountInspectionForm, renderInspectionListItem } from "./inspection-form.js";
import {
	createChipPicker,
	createProductCards,
	createStepper,
} from "./ui-controls.js";

/**
 * @param {HTMLElement} root
 * @param {{
 *   sites: import('../src/types').Site[];
 *   fetchJson: (path: string, options?: RequestInit) => Promise<unknown>;
 *   onRefresh?: () => void;
 *   context?: { getSiteId: () => string; getHiveIndex: () => number };
 * }} opts
 * @returns {Promise<(() => void) | null>}
 */
export async function renderRecordsPanel(root, { sites, fetchJson, onRefresh, context }) {
	const categories = await fetchJson("/api/inspection-fields");
	const useSharedContext = Boolean(context);

	root.innerHTML = `
		<div class="card inspection-card">
			<h2>Log inspection</h2>
			<p class="hint">${useSharedContext ? "Recording for the site and hive selected above." : "Tap through each category — only fill what you checked today."}</p>
			${
				useSharedContext
					? ""
					: `
			<div class="field">
				<span>Site</span>
				<div id="rec-site"></div>
			</div>
			<div class="field">
				<span>Hive</span>
				<div id="rec-hive"></div>
			</div>`
			}
			<div id="inspection-form"></div>
			<label class="field">
				<span>Notes</span>
				<textarea id="rec-notes" rows="2" placeholder="Anything else worth remembering…"></textarea>
			</label>
			<div class="field">
				<span>Photo</span>
				<label class="file-btn">
					<input type="file" id="rec-photo" accept="image/*" capture="environment">
					📷 Add photo
				</label>
			</div>
			<button type="button" id="rec-save" class="btn btn-primary">Save inspection</button>
		</div>
		<details class="card log-details">
			<summary><h2>Log treatment</h2></summary>
			<div class="log-details-body">
				<div class="field">
					<span>Product</span>
					<div id="treat-product"></div>
				</div>
				<label class="field">
					<span>Applied date</span>
					<input type="date" id="treat-date">
				</label>
				<button type="button" id="treat-save" class="btn btn-secondary">Log treatment</button>
			</div>
		</details>
		<details class="card log-details">
			<summary><h2>Log harvest</h2></summary>
			<div class="log-details-body">
				<div class="field">
					<div id="harvest-frames"></div>
				</div>
				<label class="field">
					<span>Weight (lbs, optional)</span>
					<input type="number" id="harvest-lbs" min="0" step="0.1" placeholder="e.g. 42">
				</label>
				<button type="button" id="harvest-save" class="btn btn-secondary">Log harvest</button>
			</div>
		</details>
		<div class="card">
			<h2>Recent inspections</h2>
			<ul id="rec-list" class="history-list"></ul>
		</div>`;

	const inspectionForm = mountInspectionForm(root.querySelector("#inspection-form"), { categories });

	/** @type {ReturnType<typeof createChipPicker> | null} */
	let sitePicker = null;
	/** @type {ReturnType<typeof createChipPicker> | null} */
	let hivePicker = null;

	if (!useSharedContext) {
		sitePicker = createChipPicker(root.querySelector("#rec-site"), {
			items: sites.map((s) => ({ value: s.id, label: s.name })),
			value: sites[0]?.id ?? "",
			ariaLabel: "Choose site",
			onChange: () => {
				updateHivePicker();
				void loadInspections();
			},
		});

		hivePicker = createChipPicker(root.querySelector("#rec-hive"), {
			items: [],
			ariaLabel: "Choose hive",
			emptyLabel: "No hives at this site",
			onChange: () => void loadInspections(),
		});
	}

	const productPicker = createProductCards(root.querySelector("#treat-product"), {});

	const harvestStepper = createStepper(root.querySelector("#harvest-frames"), {
		label: "Frames harvested",
		min: 1,
		max: 50,
		value: 9,
	});

	const treatDate = root.querySelector("#treat-date");
	treatDate.value = new Date().toISOString().slice(0, 10);

	function getSiteId() {
		return useSharedContext ? context.getSiteId() : sitePicker.getValue();
	}

	function getHiveIndex() {
		return useSharedContext ? context.getHiveIndex() : Number(hivePicker.getValue());
	}

	function updateHivePicker() {
		if (useSharedContext || !hivePicker) return;
		const site = sites.find((s) => s.id === sitePicker.getValue());
		const items = (site?.hives ?? []).map((_, i) => ({
			value: String(i),
			label: `Hive ${i + 1}`,
		}));
		hivePicker.setItems(items);
	}

	if (!useSharedContext) {
		updateHivePicker();
	}

	async function loadInspections() {
		const list = root.querySelector("#rec-list");
		const siteId = getSiteId();
		if (!siteId) {
			list.innerHTML = `<li class="hint">Select a site to view inspections.</li>`;
			return;
		}
		try {
			const rows = await fetchJson(
				`/api/inspections?siteId=${siteId}&hiveIndex=${getHiveIndex()}&limit=10`,
			);
			if (!rows.length) {
				list.innerHTML = `<li class="hint">No inspections yet.</li>`;
				return;
			}
			list.innerHTML = rows.map((r) => renderInspectionListItem(r, categories)).join("");
		} catch {
			list.innerHTML = `<li class="hint">Could not load inspections.</li>`;
		}
	}

	root.querySelector("#rec-save").addEventListener("click", async () => {
		const btn = root.querySelector("#rec-save");
		btn.disabled = true;
		try {
			const observations = inspectionForm.getObservations();
			const inspection = await fetchJson("/api/inspections", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					siteId: getSiteId(),
					hiveIndex: getHiveIndex(),
					observations,
					notes: root.querySelector("#rec-notes").value.trim() || null,
				}),
			});

			const photoInput = root.querySelector("#rec-photo");
			if (photoInput.files?.[0]) {
				const file = photoInput.files[0];
				await fetch(
					`/api/attachments?parentType=inspection&parentId=${inspection.id}`,
					{ method: "POST", headers: { "Content-Type": file.type }, body: file },
				);
				photoInput.value = "";
			}

			root.querySelector("#rec-notes").value = "";
			inspectionForm.reset();
			await loadInspections();
			onRefresh?.();
		} catch (err) {
			alert(err.message);
		} finally {
			btn.disabled = false;
		}
	});

	root.querySelector("#treat-save").addEventListener("click", async () => {
		try {
			await fetchJson("/api/treatments", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					siteId: getSiteId(),
					hiveIndex: getHiveIndex(),
					product: productPicker.getValue(),
					appliedAt: treatDate.value,
				}),
			});
			alert("Treatment logged.");
			onRefresh?.();
		} catch (err) {
			alert(err.message);
		}
	});

	root.querySelector("#harvest-save").addEventListener("click", async () => {
		try {
			await fetchJson("/api/harvests", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					siteId: getSiteId(),
					hiveIndex: getHiveIndex(),
					frameCount: harvestStepper.getValue(),
					weightLbs: Number(root.querySelector("#harvest-lbs").value) || null,
				}),
			});
			alert("Harvest logged.");
			onRefresh?.();
		} catch (err) {
			alert(err.message);
		}
	});

	await loadInspections();

	return () => void loadInspections();
}

export async function renderInventoryPanel(root, fetchJson) {
	const items = await fetchJson("/api/inventory");
	root.innerHTML = `
		<div class="card">
			<h2>Warehouse inventory</h2>
			<p class="hint">Track gear at home base. Manifest generation warns when stock is low.</p>
			<ul id="inv-list" class="gear-list"></ul>
		</div>`;

	const list = root.querySelector("#inv-list");
	list.innerHTML = items
		.map(
			(item) => `
		<li class="gear-item inventory-row${item.quantity < item.parLevel ? " inventory-low" : ""}">
			<div>
				<div>${item.gearId.replace(/-/g, " ")}</div>
				<div class="gear-cat">par ${item.parLevel}</div>
			</div>
			<div class="inventory-controls">
				<button type="button" class="btn-counter inv-minus" data-id="${item.gearId}">−</button>
				<span>${item.quantity}</span>
				<button type="button" class="btn-counter inv-plus" data-id="${item.gearId}">+</button>
			</div>
		</li>`,
		)
		.join("");

	async function adjust(gearId, delta) {
		await fetchJson("/api/inventory/adjust", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ gearId, delta }),
		});
		await renderInventoryPanel(root, fetchJson);
	}

	list.querySelectorAll(".inv-minus").forEach((btn) => {
		btn.addEventListener("click", () => void adjust(btn.dataset.id, -1));
	});
	list.querySelectorAll(".inv-plus").forEach((btn) => {
		btn.addEventListener("click", () => void adjust(btn.dataset.id, 1));
	});
}
