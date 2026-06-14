import { renderAnalytics } from "./analytics.js";
import { renderChatPanel, stopChatPoll } from "./chat.js";
import { renderInventoryPanel, renderRecordsPanel } from "./records.js";
import {
	ensureSiteCoordinates,
	initSiteMap,
	refreshSiteMapSize,
	updateSiteMap,
} from "./site-map.js";
import { drainQueue, enqueueRequest, installSyncHandlers, queueSize } from "./sync-queue.js";
import { createChipPicker, createSegmented, createStepper, createTaskPicker } from "./ui-controls.js";

/** @type {{ siteId: string; playbookId: string; variables: Record<string, number> }[]} */
let dayPlan = [];

/** @type {import('../src/types').Playbook[]} */
let playbooks = [];

/** @type {import('../src/types').Site[]} */
let sites = [];

/** @type {import('../src/types').StoredManifest | null} */
let manifest = null;

/** @type {import('../src/types').ManifestSummary[]} */
let manifestHistory = [];

/** @type {string | null} */
let selectedManifestId = null;

/** @type {import('../src/types').Analytics | null} */
let analytics = null;

/** @type {{ unmount: () => void; openHive: (siteId: string, hiveIndex: number) => void } | null} */
let hivePlannerHandle = null;

/** @type {string | null} */
let chatPendingSiteId = null;

/** @type {{ siteId: string; hiveIndex: number; segment?: "hive" | "log" } | null} */
let fieldDeepLink = null;

/** @type {"hive" | "log"} */
let fieldSegment = "hive";

/** @type {"insights" | "chat"} */
let moreSegment = "insights";

/** @type {ReturnType<typeof createChipPicker> | null} */
let fieldSitePicker = null;

/** @type {ReturnType<typeof createChipPicker> | null} */
let fieldHivePicker = null;

/** @type {ReturnType<typeof createSegmented> | null} */
let fieldSegmentControl = null;

/** @type {ReturnType<typeof createSegmented> | null} */
let moreSegmentControl = null;

/** @type {(() => void) | null} */
let reloadRecordsPanel = null;

/** @type {ReturnType<typeof createChipPicker> | null} */
let sitePicker = null;

/** @type {ReturnType<typeof createTaskPicker> | null} */
let taskPicker = null;

/** @type {ReturnType<typeof createStepper> | null} */
let newSiteDeepsStepper = null;

/** @type {ReturnType<typeof createStepper> | null} */
let newSiteSupersStepper = null;

/** @type {ReturnType<typeof createStepper> | null} */
let newSiteFramesStepper = null;

/** @type {Map<string, ReturnType<typeof createStepper>>} */
const variableSteppers = new Map();

/** @type {boolean} */
let siteMapReady = false;

/** @type {Promise<void> | null} */
let siteMapLoadPromise = null;

/** @type {Promise<void> | null} */
let siteMapGeocodePromise = null;

/** @type {import('../src/types').TreatmentDue[]} */
let dueTreatments = [];

async function apiFetch(path, options) {
	if (!navigator.onLine && options?.method && options.method !== "GET") {
		let body = null;
		if (options.body) {
			try {
				body = JSON.parse(options.body);
			} catch {
				body = null;
			}
		}
		await enqueueRequest(options.method, path, body);
		await updateSyncBadge();
		return { queued: true };
	}

	const res = await fetch(path, options);
	if (!res.ok) {
		const err = await res.json().catch(() => ({}));
		throw new Error(err.error ?? `API error: ${res.status}`);
	}
	return res.json();
}

async function fetchJson(path, options) {
	return apiFetch(path, options);
}

async function updateSyncBadge() {
	const pending = await queueSize();
	let badge = document.getElementById("sync-badge");
	if (pending > 0) {
		if (!badge) {
			badge = document.createElement("span");
			badge.id = "sync-badge";
			badge.className = "sync-badge";
			document.querySelector(".header-brand")?.appendChild(badge);
		}
		badge.textContent = `${pending} pending sync`;
		badge.hidden = false;
	} else if (badge) {
		badge.hidden = true;
	}
}

async function flushSyncQueue() {
	try {
		await drainQueue(async (path, options) => {
			const res = await fetch(path, options);
			if (!res.ok) throw new Error(String(res.status));
		});
	} catch {
		/* retry on next online */
	}
	await updateSyncBadge();
	sites = await fetchJson("/api/sites");
	populatePickers();
	populateFieldPickers();
	renderSites();
}

async function loadPlan() {
	const data = await fetchJson("/api/plan");
	dayPlan = data.tasks ?? [];
}

async function loadManifestHistory() {
	manifestHistory = await fetchJson("/api/manifests");
	renderManifestHistory();
}

async function loadDueTreatments() {
	try {
		dueTreatments = await fetchJson("/api/treatments?due=true");
	} catch {
		dueTreatments = [];
	}
	renderTreatmentBanner();
}

async function savePlan() {
	await fetchJson("/api/plan", {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ tasks: dayPlan }),
	});
}

function formatDate(isoDate) {
	const [year, month, day] = isoDate.split("-");
	return new Date(Number(year), Number(month) - 1, Number(day)).toLocaleDateString(undefined, {
		weekday: "short",
		month: "short",
		day: "numeric",
	});
}

function formatDateTime(iso) {
	return new Date(iso).toLocaleString(undefined, {
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit",
	});
}

async function loadAnalytics() {
	analytics = await fetchJson("/api/analytics");
	renderAnalytics(document.getElementById("analytics-content"), analytics);
}

async function loadSeasonalPrompts() {
	const card = document.getElementById("seasonal-prompts");
	const list = document.getElementById("prompt-list");
	try {
		const prompts = await fetchJson("/api/prompts");
		if (!prompts.length) {
			card.hidden = true;
			return;
		}
		card.hidden = false;
		list.innerHTML = prompts
			.map(
				(p) => `
			<li class="prompt-item">
				<div>
					<strong>${p.playbookName}</strong>
					<span>${p.reason}</span>
				</div>
				<button type="button" class="btn btn-secondary prompt-add" data-playbook="${p.playbookId}">Add</button>
			</li>`,
			)
			.join("");

		list.querySelectorAll(".prompt-add").forEach((btn) => {
			btn.addEventListener("click", async () => {
				const siteId = sitePicker?.getValue() ?? sites[0]?.id;
				dayPlan.push({ siteId, playbookId: btn.dataset.playbook, variables: {} });
				await savePlan();
				renderTaskList();
			});
		});
	} catch {
		card.hidden = true;
	}
}

function applyWeatherChip(chip, forecast) {
	const summary = forecast?.summary?.trim();
	if (!summary) {
		chip.className = "weather-chip weather-unavailable";
		chip.textContent = "🌤️ unavailable";
		return;
	}
	chip.className = `weather-chip weather-${forecast.warning ?? "ok"}`;
	chip.textContent = summary;
}

async function loadSiteWeather(siteId) {
	const chip = document.getElementById("site-weather");
	if (!siteId) {
		chip.hidden = true;
		return;
	}
	chip.hidden = false;
	chip.className = "weather-chip weather-loading";
	chip.textContent = "🌤️ loading…";
	try {
		const w = await fetchJson(`/api/weather?siteId=${encodeURIComponent(siteId)}`);
		applyWeatherChip(chip, w);
	} catch {
		chip.className = "weather-chip weather-unavailable";
		chip.textContent = "🌤️ unavailable";
	}
}

function renderTreatmentBanner() {
	const banner = document.getElementById("treatment-banner");
	if (!dueTreatments.length) {
		banner.hidden = true;
		return;
	}
	banner.hidden = false;
	banner.innerHTML = `<strong>${dueTreatments.length} hive${dueTreatments.length !== 1 ? "s" : ""} due for mite treatment.</strong>
		<button type="button" id="add-treatment-plan" class="link-btn">Add to day plan</button>`;
	document.getElementById("add-treatment-plan")?.addEventListener("click", async () => {
		for (const t of dueTreatments) {
			dayPlan.push({
				siteId: t.siteId,
				playbookId: "mite-treatment",
				variables: { hiveCount: 1 },
			});
		}
		await savePlan();
		renderTaskList();
	});
}

async function init() {
	installSyncHandlers(flushSyncQueue);

	[playbooks, sites] = await Promise.all([
		fetchJson("/api/playbooks"),
		fetchJson("/api/sites"),
	]);
	await Promise.all([loadPlan(), loadManifestHistory(), loadDueTreatments(), loadSeasonalPrompts()]);
	await updateSyncBadge();

	populatePickers();
	populateFieldPickers();
	setupFieldSegments();
	setupMoreSegments();
	renderSites();
	renderTaskList();
	setupTabs();
	setupEvents();
	await switchTab("today");

	const siteId = sitePicker?.getValue();
	if (siteId) void loadSiteWeather(siteId);
}

function getFieldSiteId() {
	return fieldSitePicker?.getValue() ?? sites[0]?.id ?? "";
}

function getFieldHiveIndex() {
	return Number(fieldHivePicker?.getValue() ?? "0");
}

function syncFieldContextToHive() {
	if (!hivePlannerHandle) return;
	const siteId = getFieldSiteId();
	if (!siteId) return;
	hivePlannerHandle.openHive(siteId, getFieldHiveIndex());
}

function populateFieldPickers() {
	const siteItems = sites.map((s) => ({ value: s.id, label: s.name }));
	const currentSite = fieldSitePicker?.getValue() ?? fieldDeepLink?.siteId ?? sites[0]?.id ?? "";

	if (!fieldSitePicker) {
		fieldSitePicker = createChipPicker(document.getElementById("field-site-picker"), {
			items: siteItems,
			value: currentSite,
			ariaLabel: "Field site",
			onChange: () => {
				updateFieldHivePicker();
				syncFieldContextToHive();
				reloadRecordsPanel?.();
			},
		});
	} else {
		fieldSitePicker.setItems(siteItems);
		if (currentSite) fieldSitePicker.setValue(currentSite);
	}

	if (!fieldHivePicker) {
		fieldHivePicker = createChipPicker(document.getElementById("field-hive-picker"), {
			items: [],
			ariaLabel: "Field hive",
			emptyLabel: "No hives at this site",
			onChange: () => {
				syncFieldContextToHive();
				reloadRecordsPanel?.();
			},
		});
	}

	updateFieldHivePicker();
}

function updateFieldHivePicker() {
	const site = sites.find((s) => s.id === getFieldSiteId());
	const items = (site?.hives ?? []).map((_, i) => ({
		value: String(i),
		label: `Hive ${i + 1}`,
	}));
	const preferred = fieldDeepLink?.hiveIndex ?? getFieldHiveIndex();
	fieldHivePicker?.setItems(items);
	if (items.length) {
		const idx = Math.min(preferred, items.length - 1);
		fieldHivePicker?.setValue(String(idx));
	}
}

function setupFieldSegments() {
	fieldSegmentControl = createSegmented(document.getElementById("field-segment"), {
		options: [
			{ value: "hive", label: "Hive", icon: "🏠" },
			{ value: "log", label: "Log", icon: "📋" },
		],
		value: fieldSegment,
		allowEmpty: false,
		onChange: (value) => {
			if (!value) return;
			fieldSegment = /** @type {"hive" | "log"} */ (value);
			updateFieldPanels();
		},
	});
}

function setupMoreSegments() {
	moreSegmentControl = createSegmented(document.getElementById("more-segment"), {
		options: [
			{ value: "insights", label: "Insights", icon: "📊" },
			{ value: "chat", label: "Chat", icon: "💬" },
		],
		value: moreSegment,
		allowEmpty: false,
		onChange: (value) => {
			if (!value) return;
			moreSegment = /** @type {"insights" | "chat"} */ (value);
			updateMorePanels();
		},
	});
}

function updateFieldPanels() {
	const hivePanel = document.getElementById("field-hive-panel");
	const logPanel = document.getElementById("field-log-panel");
	const showHive = fieldSegment === "hive";
	hivePanel.hidden = !showHive;
	logPanel.hidden = showHive;
	if (showHive) {
		void mountFieldHive();
	} else {
		reloadRecordsPanel?.();
	}
}

async function updateMorePanels() {
	const insightsPanel = document.getElementById("more-insights-panel");
	const chatPanel = document.getElementById("more-chat-panel");
	const showInsights = moreSegment === "insights";
	insightsPanel.hidden = !showInsights;
	chatPanel.hidden = showInsights;

	if (showInsights) {
		stopChatPoll();
		await loadAnalytics();
	} else {
		const initialSiteId = chatPendingSiteId ?? getFieldSiteId();
		chatPendingSiteId = null;
		renderChatPanel(document.getElementById("chat-content"), {
			sites,
			fetchJson,
			initialSiteId,
		});
	}
}

function populatePickers() {
	const siteItems = sites.map((s) => ({ value: s.id, label: s.name }));

	if (!sitePicker) {
		sitePicker = createChipPicker(document.getElementById("site-picker"), {
			items: siteItems,
			value: sites[0]?.id ?? "",
			ariaLabel: "Choose site",
			onChange: (siteId) => void loadSiteWeather(siteId),
		});
	} else {
		sitePicker.setItems(siteItems);
	}

	if (!taskPicker) {
		taskPicker = createTaskPicker(document.getElementById("task-picker"), {
			playbooks,
			value: playbooks[0]?.id ?? "",
			onChange: () => updatePlaybookDesc(),
		});
	} else {
		taskPicker.setPlaybooks(playbooks);
	}

	updatePlaybookDesc();
}

function updatePlaybookDesc() {
	const id = taskPicker?.getValue() ?? "";
	const playbook = playbooks.find((p) => p.id === id);
	document.getElementById("playbook-desc").textContent = playbook?.description ?? "";

	const container = document.getElementById("variables");
	container.innerHTML = "";
	variableSteppers.clear();

	for (const v of playbook?.variables ?? []) {
		const wrap = document.createElement("div");
		wrap.className = "field";
		container.appendChild(wrap);

		const stepper = createStepper(wrap, {
			label: v.label,
			min: v.min ?? 1,
			max: v.max ?? 999,
			value: v.defaultValue,
			dataKey: v.key,
		});
		variableSteppers.set(v.key, stepper);
	}
}

function getVariables() {
	/** @type {Record<string, number>} */
	const vars = {};
	for (const [key, stepper] of variableSteppers) {
		vars[key] = stepper.getValue();
	}
	return vars;
}

function setupEvents() {
	if (!newSiteDeepsStepper) {
		newSiteDeepsStepper = createStepper(document.getElementById("new-site-deeps"), {
			min: 0,
			max: 50,
			value: 1,
		});
		newSiteSupersStepper = createStepper(document.getElementById("new-site-supers"), {
			min: 0,
			max: 50,
			value: 0,
		});
		newSiteFramesStepper = createStepper(document.getElementById("new-site-frames"), {
			min: 1,
			max: 30,
			value: 10,
		});
	}

	document.getElementById("add-task").addEventListener("click", async () => {
		const siteId = sitePicker?.getValue() ?? "";
		const playbookId = taskPicker?.getValue() ?? "";
		dayPlan.push({ siteId, playbookId, variables: getVariables() });
		await savePlan();
		renderTaskList();
	});

	document.getElementById("optimize-route").addEventListener("click", async () => {
		const btn = document.getElementById("optimize-route");
		btn.disabled = true;
		btn.textContent = "Optimizing…";
		try {
			const result = await fetchJson("/api/plan/optimize", { method: "POST" });
			if (result.tasks) {
				dayPlan = result.tasks;
				await savePlan();
				renderTaskList();
			}
			if (result.mapsUrl) {
				window.open(result.mapsUrl, "_blank", "noopener");
			}
		} catch (err) {
			alert(err.message);
		} finally {
			btn.disabled = dayPlan.length < 2;
			btn.textContent = "Optimize route";
		}
	});

	document.getElementById("generate-manifest").addEventListener("click", async () => {
		const btn = document.getElementById("generate-manifest");
		btn.disabled = true;
		btn.textContent = "Generating…";

		try {
			manifest = await fetchJson("/api/manifest", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ tasks: dayPlan }),
			});
			selectedManifestId = manifest.id;
			await loadManifestHistory();
			renderManifest();
			switchTab("gear");
			analytics = null;

			const hasHarvest = dayPlan.some((t) => t.playbookId === "honey-harvest");
			if (hasHarvest && !manifest.queued) {
				const harvestTask = dayPlan.find((t) => t.playbookId === "honey-harvest");
				const frames = harvestTask?.variables?.frameCount ?? 9;
				if (confirm("Log harvest yield for this visit?")) {
					await fetchJson("/api/harvests", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							siteId: harvestTask.siteId,
							frameCount: frames,
							manifestId: manifest.id,
						}),
					});
				}
			}
		} catch (err) {
			alert(err.message);
		} finally {
			btn.disabled = dayPlan.length === 0;
			btn.textContent = "Generate manifest";
		}
	});

	document.getElementById("add-site-btn").addEventListener("click", () => {
		document.getElementById("add-site-form").hidden = false;
		document.getElementById("add-site-btn").hidden = true;
		document.getElementById("new-site-name").focus();
	});

	document.getElementById("cancel-new-site").addEventListener("click", hideAddSiteForm);

	document.getElementById("save-new-site").addEventListener("click", async () => {
		const btn = document.getElementById("save-new-site");
		btn.disabled = true;
		btn.textContent = "Saving…";

		const name = document.getElementById("new-site-name").value.trim();
		const address = document.getElementById("new-site-address").value.trim();
		const constraintsRaw = document.getElementById("new-site-constraints").value.trim();
		const deeps = newSiteDeepsStepper?.getValue() ?? 1;
		const supers = newSiteSupersStepper?.getValue() ?? 0;
		const frames = newSiteFramesStepper?.getValue() ?? 10;

		if (!name || !address) {
			alert("Name and address are required.");
			btn.disabled = false;
			btn.textContent = "Save";
			return;
		}

		try {
			await fetchJson("/api/sites", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name,
					address,
					constraints: constraintsRaw
						? constraintsRaw.split(",").map((c) => c.trim()).filter(Boolean)
						: [],
					hives: [{ deepBroodBoxes: deeps, honeySupers: supers, framesPerBox: frames }],
				}),
			});

			sites = await fetchJson("/api/sites");
			populatePickers();
			populateFieldPickers();
			renderSites();
			hideAddSiteForm();
		} catch (err) {
			alert(err.message);
		} finally {
			btn.disabled = false;
			btn.textContent = "Save";
		}
	});
}

function hideAddSiteForm() {
	document.getElementById("add-site-form").hidden = true;
	document.getElementById("add-site-btn").hidden = false;
	document.getElementById("new-site-name").value = "";
	document.getElementById("new-site-address").value = "";
	document.getElementById("new-site-constraints").value = "";
	newSiteDeepsStepper?.setValue(1);
	newSiteSupersStepper?.setValue(0);
	newSiteFramesStepper?.setValue(10);
}

function renderTaskList() {
	const list = document.getElementById("task-list");
	const count = document.getElementById("task-count");
	const genBtn = document.getElementById("generate-manifest");
	const optBtn = document.getElementById("optimize-route");

	count.textContent = String(dayPlan.length);
	genBtn.disabled = dayPlan.length === 0;
	optBtn.disabled = dayPlan.length < 2;

	if (dayPlan.length === 0) {
		list.innerHTML = `<li class="hint" style="padding:12px 0">No visits planned yet.</li>`;
		return;
	}

	list.innerHTML = dayPlan
		.map((task, i) => {
			const site = sites.find((s) => s.id === task.siteId);
			const playbook = playbooks.find((p) => p.id === task.playbookId);
			return `
				<li class="task-item">
					<button type="button" class="task-open" data-site="${task.siteId}">
						<div class="task-info">
							<strong>${playbook?.name ?? task.playbookId}</strong>
							<span>${site?.name ?? task.siteId}</span>
						</div>
					</button>
					<button class="task-remove" data-index="${i}" aria-label="Remove">×</button>
				</li>`;
		})
		.join("");

	list.querySelectorAll(".task-remove").forEach((btn) => {
		btn.addEventListener("click", async () => {
			dayPlan.splice(Number(btn.dataset.index), 1);
			await savePlan();
			renderTaskList();
		});
	});

	list.querySelectorAll(".task-open").forEach((btn) => {
		btn.addEventListener("click", () => {
			fieldDeepLink = { siteId: btn.dataset.site, hiveIndex: 0, segment: "hive" };
			void switchTab("field");
		});
	});
}

function renderManifestHistory() {
	const list = document.getElementById("manifest-history");

	if (manifestHistory.length === 0) {
		list.innerHTML = `<li class="hint">No manifests generated yet.</li>`;
		return;
	}

	list.innerHTML = manifestHistory
		.map(
			(entry) => `
			<li>
				<button type="button" class="history-item${entry.id === selectedManifestId ? " active" : ""}" data-id="${entry.id}">
					<div>
						<strong>${formatDate(entry.planDate)} · ${entry.taskCount} visit${entry.taskCount !== 1 ? "s" : ""}</strong>
						<span>${entry.siteNames.join(", ")}</span>
					</div>
					<span>${formatDateTime(entry.generatedAt)}</span>
				</button>
			</li>`,
		)
		.join("");

	list.querySelectorAll(".history-item").forEach((btn) => {
		btn.addEventListener("click", async () => {
			selectedManifestId = btn.dataset.id;
			manifest = await fetchJson(`/api/manifests/${selectedManifestId}`);
			renderManifestHistory();
			renderManifest();
		});
	});
}

function renderManifest() {
	const empty = document.getElementById("manifest-empty");
	const content = document.getElementById("manifest-content");
	const meta = document.getElementById("manifest-meta");
	const shortageWarn = document.getElementById("shortage-warn");

	if (!manifest) {
		empty.hidden = false;
		content.hidden = true;
		meta.textContent = "";
		return;
	}

	empty.hidden = true;
	content.hidden = false;
	meta.textContent = `Generated ${formatDateTime(manifest.generatedAt)} · ${manifest.perSite.length} visit${manifest.perSite.length !== 1 ? "s" : ""}`;

	if (manifest.shortages?.length) {
		shortageWarn.hidden = false;
		shortageWarn.innerHTML = `<strong>Stock shortfall:</strong> ${manifest.shortages
			.map((s) => `${s.name} (need ${s.needed}, have ${s.onHand})`)
			.join("; ")}`;
	} else {
		shortageWarn.hidden = true;
	}

	document.getElementById("truck-list").innerHTML = manifest.truckLoadingList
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

	document.getElementById("site-breakdowns").innerHTML = manifest.perSite
		.map(
			(task) => `
			<div class="card site-breakdown">
				<h3>${task.siteName} — ${task.playbookName}</h3>
				<ul class="gear-list">
					${task.gear
						.map(
							(item) => `
						<li class="gear-item">
							<div>${item.name}</div>
							<span class="gear-qty">${item.quantity}${item.unit ? ` ${item.unit}` : ""}</span>
						</li>`,
						)
						.join("")}
				</ul>
			</div>`,
		)
		.join("");
}

async function loadInventoryPanel() {
	const panel = document.getElementById("inventory-panel");
	try {
		await renderInventoryPanel(panel, fetchJson);
	} catch {
		panel.innerHTML = `<div class="card"><p class="hint">Could not load inventory.</p></div>`;
	}
}

// weather cache: deduplicate by siteId, share across same-city sites
/** @type {Map<string, {summary: string, warning: string}>} */
const weatherCache = new Map();

async function loadSiteWeatherForCard(siteId, el) {
	el.className = "weather-chip weather-loading";
	el.textContent = "🌤️ loading…";
	// check cache first
	const cached = weatherCache.get(siteId);
	if (cached) {
		applyWeatherChip(el, cached);
		return;
	}
	try {
		const w = await fetchJson(`/api/weather?siteId=${encodeURIComponent(siteId)}`);
		const result = { summary: w.summary, warning: w.warning };
		// cache by siteId
		weatherCache.set(siteId, result);
		// also cache by rounded lat/lon so same-city sites share
		if (w.lat != null && w.lon != null) {
			const key = `${w.lat.toFixed(2)},${w.lon.toFixed(2)}`;
			weatherCache.set(key, result);
		}
		applyWeatherChip(el, result);
	} catch {
		el.className = "weather-chip weather-unavailable";
		el.textContent = "🌤️ unavailable";
	}
}

// check cache using rounded coordinates if siteId not found
function getWeatherCacheKey(siteId) {
	// also check geo-keyed cache entries — stored by siteId in renderSites
	return weatherCache.get(siteId);
}

async function loadSiteMap() {
	if (siteMapLoadPromise) return siteMapLoadPromise;

	siteMapLoadPromise = (async () => {
		const container = document.getElementById("sites-map");
		if (!container || siteMapReady) return;

		initSiteMap(container);
		siteMapReady = true;

		const status = document.getElementById("sites-map-status");
		if (status) status.textContent = "Loading apiary locations…";

		sites = await ensureSiteCoordinates(sites, fetchJson);
		updateSiteMap(sites);
		refreshSiteMapSize();
	})();

	return siteMapLoadPromise;
}

async function refreshSiteMapCoords() {
	if (!siteMapReady) return;
	if (siteMapGeocodePromise) return siteMapGeocodePromise;

	siteMapGeocodePromise = (async () => {
		sites = await ensureSiteCoordinates(sites, fetchJson);
		updateSiteMap(sites);
	})().finally(() => {
		siteMapGeocodePromise = null;
	});

	return siteMapGeocodePromise;
}

function renderSites() {
	document.getElementById("sites-list").innerHTML = sites
		.map((site, si) => {
			const totalBoxes = site.hives.reduce((s, h) => s + h.deepBroodBoxes + h.honeySupers, 0);
			const totalFrames = site.hives.reduce((s, h) => s + (h.deepBroodBoxes + h.honeySupers) * h.framesPerBox, 0);
			const hasQueen = site.hives.some((h) => h.queenYear);
			const constraintIcons = site.constraints.map(iconForConstraint).filter(Boolean);
			const contacts = extractContacts(site);

			return `
			<div class="card site-card" id="site-card-${site.id}" style="animation: siteFadeIn 0.4s ${si * 0.06}s both;">
				<div class="site-card-header">
					<div>
						<h3>${site.name}</h3>
						<p class="site-address">📍 ${site.address}</p>
						${contacts.length ? `
						<div class="contact-chips">
							${contacts.map((c) => `<button type="button" class="contact-chip" data-site-id="${site.id}" data-site-name="${site.name}" data-contact="${c.raw}">${c.icon} ${c.label}</button>`).join("")}
						</div>` : ""}
					</div>
					<div class="site-stats-pills">
						<span class="stat-pill" title="Total hives">🐝 ${site.hives.length}</span>
						<span class="stat-pill" title="Total boxes">📦 ${totalBoxes}</span>
						<span class="stat-pill" title="Total frames">🖼️ ${totalFrames}</span>
						${hasQueen ? '<span class="stat-pill stat-queen" title="Queen present">👑</span>' : ''}
					</div>
				</div>

				<button type="button" class="btn btn-secondary site-field-btn" data-site="${site.id}">Open in Field</button>
				<button type="button" class="weather-chip site-card-weather" data-site="${site.id}">🌤️ forecast</button>
				<button type="button" class="contact-chip site-chat-btn" data-site-id="${site.id}">💬 Chat</button>

				${constraintIcons.length ? `<div class="constraint-icons">${constraintIcons.join("")}</div>` : ""}
				${site.constraints.length ? `
				<details class="constraints-details">
					<summary>📋 ${site.constraints.length} access note${site.constraints.length !== 1 ? "s" : ""}</summary>
					<ul class="constraints">${site.constraints.map((c) => `<li>${c}</li>`).join("")}</ul>
				</details>` : ""}

				<div class="hive-gallery">
					${site.hives.map((h, i) => `
					<div class="hive-mini-card" data-site="${site.id}" data-hive="${i}">
						<div class="hive-mini-label">Hive ${i + 1}</div>
						<div class="hive-mini-stack">
							${renderMiniStack(h.deepBroodBoxes, "deep")}
							${renderMiniStack(h.honeySupers, "super")}
						</div>
						<div class="hive-mini-stats">
							<span>${h.framesPerBox}f/box</span>
							${h.queenYear ? `<span class="queen-badge" style="--mark:${queenMarkHex(h.queenMark)}" title="Queen ${h.queenYear}${h.queenMark ? ' · ' + h.queenMark : ''}">👑 ${h.queenYear}</span>` : '<span class="no-queen-badge">no queen</span>'}
						</div>
					</div>`).join("")}
				</div>
			</div>`;
		})
		.join("");

	document.querySelectorAll(".site-card-weather").forEach((el) => {
		void loadSiteWeatherForCard(el.dataset.site, el);
	});

	document.querySelectorAll(".site-chat-btn").forEach((btn) => {
		btn.addEventListener("click", (e) => {
			e.stopPropagation();
			chatPendingSiteId = btn.dataset.siteId ?? null;
			moreSegment = "chat";
			moreSegmentControl?.setValue("chat");
			void switchTab("more");
		});
	});

	document.querySelectorAll(".site-field-btn").forEach((btn) => {
		btn.addEventListener("click", (e) => {
			e.stopPropagation();
			fieldDeepLink = { siteId: btn.dataset.site, hiveIndex: 0, segment: "hive" };
			void switchTab("field");
		});
	});

	document.querySelectorAll(".hive-mini-card").forEach((card) => {
		card.addEventListener("click", () => {
			fieldDeepLink = {
				siteId: card.dataset.site,
				hiveIndex: Number(card.dataset.hive),
				segment: "hive",
			};
			switchTab("field");
		});
		card.style.cursor = "pointer";
	});

	document.querySelectorAll(".contact-chip").forEach((chip) => {
		chip.addEventListener("click", (e) => {
			e.stopPropagation();
			showContactModal(chip.dataset.siteId, chip.dataset.siteName, chip.dataset.contact);
		});
	});

	if (siteMapReady) {
		updateSiteMap(sites);
		if (sites.some((s) => s.lat == null || s.lon == null)) {
			void refreshSiteMapCoords();
		}
	}
}

function renderMiniStack(count, type) {
	let html = "";
	for (let i = 0; i < Math.min(count, 8); i++) {
		html += `<div class="mini-box mini-${type}"></div>`;
	}
	if (count > 8) html += `<div class="mini-box mini-more">+${count - 8}</div>`;
	if (count === 0) html += `<div class="mini-box mini-empty"></div>`;
	return html;
}

function iconForConstraint(text) {
	const t = text.toLowerCase();
	if (t.includes("gate") || t.includes("code")) return '<span class="constraint-icon" title="Gate / access code">🔒</span>';
	if (t.includes("parking") || t.includes("loading") || t.includes("vehicle")) return '<span class="constraint-icon" title="Parking / vehicle">🚛</span>';
	if (t.includes("call") || t.includes("notify") || t.includes("coordinator")) return '<span class="constraint-icon" title="Call ahead">📞</span>';
	if (t.includes("roof") || t.includes("hatch") || t.includes("ladder")) return '<span class="constraint-icon" title="Roof access">🪜</span>';
	if (t.includes("hard hat") || t.includes("ppe")) return '<span class="constraint-icon" title="PPE required">⛑️</span>';
	return '<span class="constraint-icon">⚠️</span>';
}

function queenMarkHex(mark) {
	const map = { blue: "#4169e1", white: "#f0ece4", yellow: "#ffd700", red: "#dc143c", green: "#228b22" };
	return map[mark] || "#c8860a";
}

function extractContacts(site) {
	const results = [];
	const text = [site.address, ...site.constraints].join(" ");
	// phone numbers
	const phoneRe = /(\+?\d{1,2}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
	let m;
	while ((m = phoneRe.exec(text)) !== null) {
		const raw = m[0].trim();
		results.push({ raw, label: raw, icon: "📱" });
	}
	// emails
	const emailRe = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
	while ((m = emailRe.exec(text)) !== null) {
		const raw = m[0].trim();
		results.push({ raw, label: raw, icon: "📧" });
	}
	return results;
}

function showContactModal(siteId, siteName, contact) {
	const isPhone = /^[\d+()\-.\s]+$/.test(contact);
	const isEmail = contact.includes("@");
	const msgPhone = `Hi, I'm a beekeeper visiting ${siteName} today. I'll be on site shortly.`;
	const msgEmail = `Hello,\n\nI'm a beekeeper scheduled to visit ${siteName} for hive maintenance. Please let me know if there are any access issues or restrictions I should be aware of.\n\nThank you!`;

	const existing = document.getElementById("contact-modal");
	if (existing) existing.remove();

	const overlay = document.createElement("div");
	overlay.id = "contact-modal";
	overlay.className = "modal-overlay";
	overlay.innerHTML = `
		<div class="modal-card contact-modal">
			<button class="modal-close" aria-label="Close">&times;</button>
			<h3>${siteName}</h3>
			<p class="contact-detail">${isPhone ? "📱" : "📧"} ${contact}</p>
			<div class="contact-actions">
				${isPhone ? `
				<a class="btn btn-primary contact-btn" href="tel:${contact.replace(/[^\d+]/g, "")}">📞 Call</a>
				<a class="btn btn-secondary contact-btn" href="sms:${contact.replace(/[^\d+]/g, "")}?body=${encodeURIComponent(msgPhone)}">💬 Text</a>
				` : `
				<a class="btn btn-primary contact-btn" href="mailto:${contact}?subject=${encodeURIComponent("Hive visit — " + siteName)}&body=${encodeURIComponent(msgEmail)}">📧 Email</a>
				`}
				<button class="btn btn-secondary contact-btn" id="contact-copy">📋 Copy</button>
			</div>
			<p class="contact-msg-preview">${isPhone ? msgPhone : msgEmail.replace(/\n/g, "<br>")}</p>
		</div>`;
	overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.remove(); });
	overlay.querySelector(".modal-close")?.addEventListener("click", () => overlay.remove());
	overlay.querySelector("#contact-copy")?.addEventListener("click", () => {
		navigator.clipboard.writeText(contact).then(() => {
			const btn = overlay.querySelector("#contact-copy");
			if (btn) { btn.textContent = "✓ Copied"; setTimeout(() => { btn.textContent = "📋 Copy"; }, 1500); }
		});
	});
	document.body.appendChild(overlay);
}

function setupTabs() {
	document.querySelectorAll(".nav-item").forEach((tab) => {
		tab.addEventListener("click", () => switchTab(tab.dataset.tab));
	});
}

async function mountFieldHive() {
	const root = document.getElementById("hive-planner-root");
	if (!root || document.getElementById("field-hive-panel")?.hidden) return;

	if (hivePlannerHandle) {
		syncFieldContextToHive();
		return;
	}

	const { mountHivePlanner } = await import("./assets/hive-planner.js");

	hivePlannerHandle = mountHivePlanner(root, {
		sites,
		initialSiteId: getFieldSiteId(),
		initialHiveIndex: getFieldHiveIndex(),
		hideContextPickers: true,
		fetchJson,
		onAddToPlan: async (task) => {
			dayPlan.push(task);
			await savePlan();
			renderTaskList();
		},
		onSitesUpdated: (updatedSites) => {
			sites = updatedSites;
			populatePickers();
			populateFieldPickers();
			renderSites();
		},
	});
}

async function unmountFieldHive() {
	hivePlannerHandle?.unmount();
	hivePlannerHandle = null;
}

async function loadFieldRecords() {
	const panel = document.getElementById("records-content");
	reloadRecordsPanel = await renderRecordsPanel(panel, {
		sites,
		fetchJson,
		onRefresh: () => void loadDueTreatments(),
		context: {
			getSiteId: getFieldSiteId,
			getHiveIndex: getFieldHiveIndex,
		},
	});
}

async function switchTab(name) {
	const prevField = document.getElementById("panel-field")?.hidden === false;
	if (prevField && name !== "field") {
		await unmountFieldHive();
	}

	if (name !== "more" || moreSegment !== "chat") {
		stopChatPoll();
	}

	document.querySelectorAll(".nav-item").forEach((t) => {
		const active = t.dataset.tab === name;
		t.classList.toggle("active", active);
		t.setAttribute("aria-selected", String(active));
	});

	document.querySelectorAll(".panel").forEach((p) => {
		const active = p.id === `panel-${name}`;
		p.classList.toggle("active", active);
		p.hidden = !active;
	});

	if (name === "gear") {
		await loadManifestHistory();
		if (selectedManifestId && !manifest) {
			manifest = await fetchJson(`/api/manifests/${selectedManifestId}`);
		}
		renderManifest();
		await loadInventoryPanel();
	}

	if (name === "field") {
		if (fieldDeepLink) {
			fieldSegment = fieldDeepLink.segment ?? "hive";
			fieldSegmentControl?.setValue(fieldSegment);
			populateFieldPickers();
			fieldSitePicker?.setValue(fieldDeepLink.siteId);
			updateFieldHivePicker();
			fieldHivePicker?.setValue(String(fieldDeepLink.hiveIndex));
			fieldDeepLink = null;
		}
		updateFieldPanels();
		await loadFieldRecords();
		if (fieldSegment === "hive") await mountFieldHive();
	}

	if (name === "more") {
		await updateMorePanels();
	}

	if (name === "sites") {
		await loadSiteMap();
		refreshSiteMapSize();
	}
}

init().catch((err) => {
	document.body.innerHTML = `<div class="empty-state"><p>Failed to load: ${err.message}</p></div>`;
});
