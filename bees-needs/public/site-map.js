/** @typedef {import('../src/types').Site} Site */

/** @type {import('leaflet').Map | null} */
let map = null;

/** @type {import('leaflet').LayerGroup | null} */
let markersLayer = null;

/** @type {import('leaflet').DivIcon | null} */
let pinIcon = null;

function getLeaflet() {
	const L = /** @type {typeof import('leaflet')} */ (window.L);
	if (!L) throw new Error("Leaflet not loaded");
	return L;
}

function createPinIcon() {
	const L = getLeaflet();
	return L.divIcon({
		className: "site-map-pin",
		html: '<span class="site-map-pin-dot" aria-hidden="true"></span>',
		iconSize: [28, 28],
		iconAnchor: [14, 28],
		popupAnchor: [0, -26],
	});
}

/**
 * @param {HTMLElement} container
 */
export function initSiteMap(container) {
	if (map) return;

	const L = getLeaflet();
	pinIcon = createPinIcon();

	map = L.map(container, {
		zoomControl: true,
		scrollWheelZoom: false,
	});

	L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
		attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
		maxZoom: 19,
	}).addTo(map);

	markersLayer = L.layerGroup().addTo(map);
}

/**
 * @param {Site[]} sites
 */
export function updateSiteMap(sites) {
	if (!map || !markersLayer || !pinIcon) return;

	markersLayer.clearLayers();

	const located = sites.filter((s) => s.lat != null && s.lon != null);
	const status = document.getElementById("sites-map-status");

	if (!located.length) {
		map.setView([51.045, -114.07], 11);
		if (status) {
			status.textContent =
				sites.length === 0
					? "Add a site to see it on the map."
					: "Locating apiaries… pins appear once addresses are geocoded.";
		}
		return;
	}

	const L = getLeaflet();
	const bounds = L.latLngBounds([]);

	for (const site of located) {
		const latLng = L.latLng(site.lat, site.lon);
		bounds.extend(latLng);

		const marker = L.marker(latLng, { icon: pinIcon });
		marker.bindPopup(`
			<div class="site-map-popup">
				<strong>${escapeHtml(site.name)}</strong>
				<p>${escapeHtml(site.address)}</p>
				<button type="button" class="site-map-scroll" data-site-id="${escapeHtml(site.id)}">View site details</button>
			</div>
		`);

		marker.on("popupopen", (e) => {
			const popupEl = e.popup.getElement();
			popupEl
				?.querySelector(`.site-map-scroll[data-site-id="${site.id}"]`)
				?.addEventListener("click", () => scrollToSiteCard(site.id), { once: true });
		});

		markersLayer.addLayer(marker);
	}

	if (located.length === 1) {
		map.setView(bounds.getCenter(), 14);
	} else {
		map.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
	}

	if (status) {
		const missing = sites.length - located.length;
		status.textContent =
			missing > 0
				? `${located.length} of ${sites.length} sites on map — ${missing} still geocoding.`
				: `${located.length} apiary location${located.length !== 1 ? "s" : ""}. Tap a pin for details.`;
	}
}

export function refreshSiteMapSize() {
	if (!map) return;
	requestAnimationFrame(() => map?.invalidateSize());
}

/**
 * Geocode sites missing coordinates via the weather endpoint (persists lat/lon).
 * @param {Site[]} sites
 * @param {(path: string) => Promise<unknown>} fetchJson
 * @returns {Promise<Site[]>}
 */
export async function ensureSiteCoordinates(sites, fetchJson) {
	const missing = sites.filter((s) => s.lat == null || s.lon == null);
	if (!missing.length) return sites;

	for (const site of missing) {
		try {
			await fetchJson(`/api/weather?siteId=${encodeURIComponent(site.id)}`);
		} catch {
			/* geocode may fail for bad addresses */
		}
	}

	return /** @type {Promise<Site[]>} */ (fetchJson("/api/sites"));
}

/**
 * @param {string} siteId
 */
function scrollToSiteCard(siteId) {
	const card = document.getElementById(`site-card-${siteId}`);
	if (!card) return;
	card.scrollIntoView({ behavior: "smooth", block: "start" });
	card.classList.add("site-card-highlight");
	setTimeout(() => card.classList.remove("site-card-highlight"), 1600);
	map?.closePopup();
}

/**
 * @param {string} text
 */
function escapeHtml(text) {
	return text
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
}
