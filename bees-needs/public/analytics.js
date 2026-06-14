const CHART_COLORS = ["#c8860a", "#2d6a4f", "#8a5e06", "#5c7a99", "#b85c38", "#6b6358"];

function maxCount(items) {
	return Math.max(...items.map((i) => i.count ?? i.visits ?? i.totalQuantity ?? 0), 1);
}

function formatShortDate(isoDate) {
	const [, month, day] = isoDate.split("-");
	return `${month}/${day}`;
}

export function renderAnalytics(container, data) {
	if (!data.kpis.totalPlannedVisits && !data.kpis.totalManifests) {
		container.innerHTML = `
			<div class="empty-state">
				<p>Plan some site visits and generate manifests to see analytics here.</p>
			</div>`;
		return;
	}

	container.innerHTML = `
		<div class="stat-grid">
			${renderStatCard("Planned visits", data.kpis.totalPlannedVisits, "Across all days")}
			${renderStatCard("Manifests", data.kpis.totalManifests, "Generated runs")}
			${renderStatCard("Due treatments", data.overdueTreatments ?? 0, "Overdue mite treatments")}
			${renderStatCard("Harvest (lbs)", Math.round(data.harvestTotalLbs ?? 0), "This year")}
			${renderStatCard("Active sites", `${data.kpis.activeSites}/${data.kpis.registeredSites}`, "With visit history")}
			${renderStatCard("Avg visits/day", data.kpis.avgVisitsPerDay, `${data.kpis.planningDays} planning days`)}
		</div>

		<div class="card">
			<h2>Site visit frequency</h2>
			<p class="hint chart-desc">How often each apiary appears in day plans</p>
			${renderHorizontalBars(
				data.siteVisits.map((s) => ({ label: s.name, value: s.count, pct: s.percentage })),
				"visits",
			)}
		</div>

		<div class="card">
			<h2>Task mix</h2>
			<p class="hint chart-desc">Share of playbook usage across all visits</p>
			<div class="donut-row">
				${renderDonut(data.playbookUsage)}
				<ul class="donut-legend">
					${data.playbookUsage
						.map(
							(item, i) => `
						<li>
							<span class="legend-swatch" style="background:${CHART_COLORS[i % CHART_COLORS.length]}"></span>
							<span>${item.name}</span>
							<strong>${item.percentage}%</strong>
						</li>`,
						)
						.join("")}
				</ul>
			</div>
		</div>

		<div class="card">
			<h2>Activity · last 14 days</h2>
			<p class="hint chart-desc">Daily planned visits</p>
			${renderColumnChart(data.dailyActivity)}
		</div>

		<div class="card">
			<h2>Busiest days</h2>
			<p class="hint chart-desc">Visit distribution by day of week</p>
			${renderDayOfWeekChart(data.dayOfWeek)}
		</div>

		<div class="card">
			<h2>Site utilization</h2>
			<p class="hint chart-desc">Visits per hive — higher means more attention per colony</p>
			${renderUtilizationBars(data.siteUtilization)}
		</div>

		${
			data.harvestBySite?.length
				? `
		<div class="card">
			<h2>Harvest yield by site</h2>
			<p class="hint chart-desc">Honey logged this year (lbs)</p>
			${renderHorizontalBars(
				data.harvestBySite.map((s) => ({
					label: s.siteName,
					value: Math.round(s.totalLbs),
					pct: 0,
				})),
				"lbs",
			)}
		</div>`
				: ""
		}

		${
			data.topGear.length
				? `
		<div class="card">
			<h2>Top gear demand</h2>
			<p class="hint chart-desc">Most-loaded items across all manifests</p>
			${renderGearBars(data.topGear)}
		</div>`
				: ""
		}
	`;
}

function renderStatCard(label, value, sub) {
	return `
		<div class="stat-card">
			<span class="stat-value">${value}</span>
			<span class="stat-label">${label}</span>
			<span class="stat-sub">${sub}</span>
		</div>`;
}

function renderHorizontalBars(items, unit) {
	if (!items.length) return `<p class="hint">No data yet.</p>`;
	const max = maxCount(items.map((i) => ({ count: i.value })));

	return `
		<div class="bar-chart bar-chart--horizontal">
			${items
				.map(
					(item) => `
				<div class="bar-row">
					<span class="bar-label">${item.label}</span>
					<div class="bar-track">
						<div class="bar-fill" style="width:${(item.value / max) * 100}%"></div>
					</div>
					<span class="bar-value">${item.value} <small>${unit}</small></span>
				</div>`,
				)
				.join("")}
		</div>`;
}

function renderDonut(segments) {
	if (!segments.length) return `<p class="hint">No task data yet.</p>`;

	const total = segments.reduce((sum, s) => sum + s.count, 0);
	const size = 120;
	const stroke = 22;
	const radius = (size - stroke) / 2;
	const circumference = 2 * Math.PI * radius;
	let offset = 0;

	const arcs = segments
		.map((seg, i) => {
			const length = (seg.count / total) * circumference;
			const dash = `${length} ${circumference - length}`;
			const rotation = (offset / circumference) * 360 - 90;
			offset += length;
			return `<circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none"
				stroke="${CHART_COLORS[i % CHART_COLORS.length]}" stroke-width="${stroke}"
				stroke-dasharray="${dash}" transform="rotate(${rotation} ${size / 2} ${size / 2})"
				stroke-linecap="butt" />`;
		})
		.join("");

	return `
		<svg class="donut-chart" viewBox="0 0 ${size} ${size}" role="img" aria-label="Task mix chart">
			${arcs}
			<text x="50%" y="50%" text-anchor="middle" dy="0.35em" class="donut-center">${total}</text>
		</svg>`;
}

function renderColumnChart(days) {
	const max = maxCount(days.map((d) => ({ count: d.visits })));

	return `
		<div class="bar-chart bar-chart--columns">
			${days
				.map(
					(day) => `
				<div class="col-bar" title="${day.date}: ${day.visits} visits">
					<div class="col-fill" style="height:${day.visits ? (day.visits / max) * 100 : 0}%">
						${day.visits ? `<span class="col-value">${day.visits}</span>` : ""}
					</div>
					<span class="col-label">${formatShortDate(day.date)}</span>
				</div>`,
				)
				.join("")}
		</div>`;
}

function renderDayOfWeekChart(days) {
	const max = maxCount(days.map((d) => ({ count: d.visits })));

	return `
		<div class="bar-chart bar-chart--dow">
			${days
				.map(
					(day) => `
				<div class="dow-bar">
					<div class="dow-fill-wrap">
						<div class="dow-fill" style="height:${day.visits ? (day.visits / max) * 100 : 4}%"></div>
					</div>
					<span class="dow-label">${day.day}</span>
					<span class="dow-pct">${day.percentage}%</span>
				</div>`,
				)
				.join("")}
		</div>`;
}

function renderUtilizationBars(sites) {
	if (!sites.length) return `<p class="hint">No site data yet.</p>`;
	const max = Math.max(...sites.map((s) => s.visitsPerHive), 1);

	return `
		<div class="bar-chart bar-chart--horizontal">
			${sites
				.map(
					(site) => `
				<div class="util-block">
					<div class="bar-row">
						<span class="bar-label">${site.siteName.split(" ")[0]}</span>
						<div class="bar-track bar-track--util">
							<div class="bar-fill bar-fill--green" style="width:${(site.visitsPerHive / max) * 100}%"></div>
						</div>
						<span class="bar-value">${site.visitsPerHive} <small>/ hive</small></span>
					</div>
					<p class="util-meta">${site.visits} visits · ${site.hiveCount} hive${site.hiveCount !== 1 ? "s" : ""}</p>
				</div>`,
				)
				.join("")}
		</div>`;
}

function renderGearBars(gear) {
	const max = maxCount(gear.map((g) => ({ count: g.totalQuantity })));

	return `
		<div class="bar-chart bar-chart--horizontal">
			${gear
				.map(
					(item) => `
				<div class="bar-row">
					<span class="bar-label">${item.name}</span>
					<div class="bar-track">
						<div class="bar-fill bar-fill--gear" style="width:${(item.totalQuantity / max) * 100}%"></div>
					</div>
					<span class="bar-value">${item.totalQuantity}</span>
				</div>`,
				)
				.join("")}
		</div>`;
}
