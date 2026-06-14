import type { Site } from "../types";

export interface WeatherForecast {
	tempMax: number;
	tempMin: number;
	windMax: number;
	precipProb: number;
	warning: "ok" | "caution" | "bad";
	summary: string;
}

const GEOCODE_URL = "https://nominatim.openstreetmap.org/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";
const DEFAULT_REGION = "Calgary, AB, Canada";

/** True when the address already names a city, province, or postal code. */
export function hasRegionInAddress(address: string): boolean {
	return (
		/\b(Calgary|YYC)\b/i.test(address) ||
		/\b(AB|Alberta)\b/i.test(address) ||
		/\b(Canada)\b/i.test(address) ||
		/\b[A-Z]\d[A-Z]\s?\d[A-Z]\d\b/i.test(address)
	);
}

/** Build geocode query variants — street-only addresses often need a city suffix. */
export function geocodeQueries(address: string): string[] {
	const trimmed = address.trim();
	if (!trimmed) return [];

	const simplified = trimmed
		.replace(/,\s*(rooftop|roof access|rear plot).*$/i, "")
		.replace(/\s*,\s*(level|suite|unit|floor|roof)\s+[^,]+/gi, "")
		.trim();

	const queries = [trimmed];
	if (simplified && simplified !== trimmed) queries.push(simplified);
	if (!hasRegionInAddress(trimmed)) {
		queries.push(`${simplified || trimmed}, ${DEFAULT_REGION}`);
	}

	return [...new Set(queries)];
}

async function tryGeocode(query: string): Promise<{ lat: number; lon: number } | null> {
	const params = new URLSearchParams({
		q: query,
		format: "json",
		limit: "1",
	});

	const res = await fetch(`${GEOCODE_URL}?${params}`, {
		headers: { "User-Agent": "BeesNeeds/1.0 (urban beekeeping app)" },
	});

	if (!res.ok) return null;

	const data = (await res.json()) as { lat: string; lon: string }[];
	if (!data[0]) return null;

	return { lat: Number(data[0].lat), lon: Number(data[0].lon) };
}

export async function geocodeAddress(address: string): Promise<{ lat: number; lon: number } | null> {
	for (const query of geocodeQueries(address)) {
		const coords = await tryGeocode(query);
		if (coords) return coords;
	}
	return null;
}

export async function ensureSiteCoords(
	db: D1Database,
	site: Site,
): Promise<{ lat: number; lon: number } | null> {
	if (site.lat != null && site.lon != null) {
		return { lat: site.lat, lon: site.lon };
	}

	const coords = await geocodeAddress(site.address);
	if (!coords) return null;

	await db
		.prepare("UPDATE sites SET lat = ?, lon = ? WHERE id = ?")
		.bind(coords.lat, coords.lon, site.id)
		.run();

	return coords;
}

export async function fetchWeather(lat: number, lon: number): Promise<WeatherForecast> {
	const params = new URLSearchParams({
		latitude: String(lat),
		longitude: String(lon),
		daily: "temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max",
		timezone: "auto",
		forecast_days: "1",
	});

	const res = await fetch(`${WEATHER_URL}?${params}`);
	if (!res.ok) {
		throw new Error("Weather service unavailable");
	}

	const data = (await res.json()) as {
		daily: {
			temperature_2m_max: number[];
			temperature_2m_min: number[];
			precipitation_probability_max: number[];
			wind_speed_10m_max: number[];
		};
	};

	const tempMax = data.daily.temperature_2m_max[0] ?? 0;
	const tempMin = data.daily.temperature_2m_min[0] ?? 0;
	const windMax = data.daily.wind_speed_10m_max[0] ?? 0;
	const precipProb = data.daily.precipitation_probability_max[0] ?? 0;

	const windMph = windMax * 0.621371;
	let warning: WeatherForecast["warning"] = "ok";
	if (windMph > 15 || precipProb > 30) warning = "caution";
	if (windMph > 25 || precipProb > 60) warning = "bad";

	const summary = `${Math.round(tempMax)}°/${Math.round(tempMin)}° · wind ${Math.round(windMph)} mph · rain ${Math.round(precipProb)}%`;

	return { tempMax, tempMin, windMax: windMph, precipProb, warning, summary };
}

export async function getSiteWeather(db: D1Database, site: Site): Promise<WeatherForecast | null> {
	const coords = await ensureSiteCoords(db, site);
	if (!coords) return null;
	return fetchWeather(coords.lat, coords.lon);
}
