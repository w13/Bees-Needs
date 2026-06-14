import type {
	ChatMessage,
	DailyManifest,
	Harvest,
	HiveConfig,
	Inspection,
	InspectionObservations,
	InventoryItem,
	ManifestSummary,
	Site,
	SiteTask,
	StoredManifest,
	Treatment,
	TreatmentDue,
} from "../types";
import { mapInspectionRow } from "../engine/inspections";
import { nextDueDate } from "../data/treatment-intervals";

type SiteRow = {
	id: string;
	name: string;
	address: string;
	constraints_json: string;
	sort_order: number;
	lat: number | null;
	lon: number | null;
};

type HiveRow = {
	site_id: string;
	deep_brood_boxes: number;
	honey_supers: number;
	frames_per_box: number;
	sort_order: number;
	queen_year: number | null;
	queen_mark: string | null;
	queen_notes: string | null;
};

type PlanTaskRow = {
	id: number;
	site_id: string;
	playbook_id: string;
	variables_json: string;
	sort_order: number;
};

function mapSite(site: SiteRow, hives: HiveRow[]): Site {
	return {
		id: site.id,
		name: site.name,
		address: site.address,
		constraints: JSON.parse(site.constraints_json) as string[],
		lat: site.lat,
		lon: site.lon,
		hives: hives
			.filter((h) => h.site_id === site.id)
			.sort((a, b) => a.sort_order - b.sort_order)
			.map(
				(h): HiveConfig => ({
					deepBroodBoxes: h.deep_brood_boxes,
					honeySupers: h.honey_supers,
					framesPerBox: h.frames_per_box,
					queenYear: h.queen_year,
					queenMark: h.queen_mark,
					queenNotes: h.queen_notes,
				}),
			),
	};
}

const SITE_SELECT = "SELECT id, name, address, constraints_json, sort_order, lat, lon FROM sites";
const HIVE_SELECT =
	"SELECT site_id, deep_brood_boxes, honey_supers, frames_per_box, sort_order, queen_year, queen_mark, queen_notes FROM hives";

export async function listSites(db: D1Database): Promise<Site[]> {
	const sites = await db.prepare(`${SITE_SELECT} ORDER BY sort_order, name`).all<SiteRow>();
	const hives = await db.prepare(`${HIVE_SELECT} ORDER BY sort_order`).all<HiveRow>();
	return (sites.results ?? []).map((site) => mapSite(site, hives.results ?? []));
}

export async function getSite(db: D1Database, id: string): Promise<Site | null> {
	const site = await db.prepare(`${SITE_SELECT} WHERE id = ?`).bind(id).first<SiteRow>();
	if (!site) return null;
	const hives = await db
		.prepare(`${HIVE_SELECT} WHERE site_id = ? ORDER BY sort_order`)
		.bind(id)
		.all<HiveRow>();
	return mapSite(site, hives.results ?? []);
}

export interface CreateSiteInput {
	name: string;
	address: string;
	constraints?: string[];
	hives?: HiveConfig[];
}

export async function createSite(db: D1Database, input: CreateSiteInput): Promise<Site> {
	const id = input.name
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");

	const constraints = input.constraints ?? [];
	const hives = input.hives?.length ? input.hives : [{ deepBroodBoxes: 1, honeySupers: 0, framesPerBox: 10 }];

	const sortOrder = (await db.prepare("SELECT COUNT(*) AS cnt FROM sites").first<{ cnt: number }>())?.cnt ?? 0;

	await db.batch([
		db
			.prepare("INSERT INTO sites (id, name, address, constraints_json, sort_order) VALUES (?, ?, ?, ?, ?)")
			.bind(id, input.name, input.address, JSON.stringify(constraints), sortOrder),
		...hives.map((h, i) =>
			db
				.prepare(
					"INSERT INTO hives (site_id, deep_brood_boxes, honey_supers, frames_per_box, sort_order, queen_year, queen_mark, queen_notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
				)
				.bind(
					id,
					h.deepBroodBoxes,
					h.honeySupers,
					h.framesPerBox,
					i,
					h.queenYear ?? null,
					h.queenMark ?? null,
					h.queenNotes ?? null,
				),
		),
	]);

	return (await getSite(db, id))!;
}

export async function getDayPlan(db: D1Database, planDate: string): Promise<SiteTask[]> {
	const tasks = await db
		.prepare(
			"SELECT id, site_id, playbook_id, variables_json, sort_order FROM plan_tasks WHERE plan_date = ? ORDER BY sort_order, id",
		)
		.bind(planDate)
		.all<PlanTaskRow>();

	return (tasks.results ?? []).map((task) => ({
		siteId: task.site_id,
		playbookId: task.playbook_id,
		variables: JSON.parse(task.variables_json) as Record<string, number>,
	}));
}

export async function saveDayPlan(db: D1Database, planDate: string, tasks: SiteTask[]): Promise<void> {
	const now = new Date().toISOString();

	await db.batch([
		db.prepare("INSERT INTO day_plans (plan_date, created_at, updated_at) VALUES (?, ?, ?) ON CONFLICT(plan_date) DO UPDATE SET updated_at = excluded.updated_at").bind(planDate, now, now),
		db.prepare("DELETE FROM plan_tasks WHERE plan_date = ?").bind(planDate),
		...tasks.map((task, index) =>
			db
				.prepare(
					"INSERT INTO plan_tasks (plan_date, site_id, playbook_id, variables_json, sort_order) VALUES (?, ?, ?, ?, ?)",
				)
				.bind(planDate, task.siteId, task.playbookId, JSON.stringify(task.variables ?? {}), index),
		),
	]);
}

export function todayDate(): string {
	return new Date().toISOString().slice(0, 10);
}

type ManifestRow = {
	id: string;
	plan_date: string;
	generated_at: string;
	task_count: number;
	data_json: string;
};

function parseStoredManifest(row: ManifestRow): StoredManifest {
	const data = JSON.parse(row.data_json) as DailyManifest;
	return {
		...data,
		id: row.id,
		generatedAt: row.generated_at,
	};
}

function toSummary(row: ManifestRow): ManifestSummary {
	const data = JSON.parse(row.data_json) as DailyManifest;
	const siteNames = [...new Set(data.perSite.map((t) => t.siteName))];
	return {
		id: row.id,
		planDate: row.plan_date,
		generatedAt: row.generated_at,
		taskCount: row.task_count,
		siteNames,
	};
}

export async function saveManifest(db: D1Database, manifest: DailyManifest): Promise<StoredManifest> {
	const id = crypto.randomUUID();
	const generatedAt = new Date().toISOString();

	await db
		.prepare(
			"INSERT INTO manifests (id, plan_date, generated_at, task_count, data_json) VALUES (?, ?, ?, ?, ?)",
		)
		.bind(id, manifest.date, generatedAt, manifest.perSite.length, JSON.stringify(manifest))
		.run();

	return { ...manifest, id, generatedAt };
}

export async function listManifests(db: D1Database, limit = 50): Promise<ManifestSummary[]> {
	const rows = await db
		.prepare(
			"SELECT id, plan_date, generated_at, task_count, data_json FROM manifests ORDER BY generated_at DESC LIMIT ?",
		)
		.bind(limit)
		.all<ManifestRow>();

	return (rows.results ?? []).map(toSummary);
}

export async function getManifest(db: D1Database, id: string): Promise<StoredManifest | null> {
	const row = await db
		.prepare("SELECT id, plan_date, generated_at, task_count, data_json FROM manifests WHERE id = ?")
		.bind(id)
		.first<ManifestRow>();

	return row ? parseStoredManifest(row) : null;
}

export async function updateHive(
	db: D1Database,
	siteId: string,
	hiveIndex: number,
	config: HiveConfig,
): Promise<Site | null> {
	const hiveRows = await db
		.prepare("SELECT id FROM hives WHERE site_id = ? ORDER BY sort_order, id")
		.bind(siteId)
		.all<{ id: number }>();

	const hiveId = hiveRows.results?.[hiveIndex]?.id;
	if (hiveId === undefined) return null;

	await db
		.prepare(
			"UPDATE hives SET deep_brood_boxes = ?, honey_supers = ?, frames_per_box = ?, queen_year = ?, queen_mark = ?, queen_notes = ? WHERE id = ?",
		)
		.bind(
			config.deepBroodBoxes,
			config.honeySupers,
			config.framesPerBox,
			config.queenYear ?? null,
			config.queenMark ?? null,
			config.queenNotes ?? null,
			hiveId,
		)
		.run();

	return getSite(db, siteId);
}

// --- Inspections ---

export async function listInspections(
	db: D1Database,
	opts: { siteId?: string; hiveIndex?: number; limit?: number },
): Promise<Inspection[]> {
	let sql = "SELECT * FROM inspections WHERE 1=1";
	const binds: (string | number)[] = [];

	if (opts.siteId) {
		sql += " AND site_id = ?";
		binds.push(opts.siteId);
	}
	if (opts.hiveIndex !== undefined) {
		sql += " AND hive_index = ?";
		binds.push(opts.hiveIndex);
	}
	sql += " ORDER BY inspected_at DESC LIMIT ?";
	binds.push(opts.limit ?? 20);

	const rows = await db.prepare(sql).bind(...binds).all();
	return (rows.results ?? []).map((r) => mapInspectionRow(r as Parameters<typeof mapInspectionRow>[0]));
}

export async function getInspection(db: D1Database, id: string): Promise<Inspection | null> {
	const row = await db.prepare("SELECT * FROM inspections WHERE id = ?").bind(id).first();
	return row ? mapInspectionRow(row as Parameters<typeof mapInspectionRow>[0]) : null;
}

export async function createInspection(
	db: D1Database,
	input: {
		siteId: string;
		hiveIndex: number;
		inspectedAt: string;
		queenSeen: boolean;
		broodPattern?: string | null;
		temperament?: string | null;
		observations?: InspectionObservations;
		notes?: string | null;
		planDate?: string | null;
	},
): Promise<Inspection> {
	const id = crypto.randomUUID();
	const createdAt = new Date().toISOString();
	const observationsJson = JSON.stringify(input.observations ?? {});

	await db
		.prepare(
			`INSERT INTO inspections (id, site_id, hive_index, inspected_at, queen_seen, brood_pattern, temperament, notes, plan_date, created_at, observations)
			 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		)
		.bind(
			id,
			input.siteId,
			input.hiveIndex,
			input.inspectedAt,
			input.queenSeen ? 1 : 0,
			input.broodPattern ?? null,
			input.temperament ?? null,
			input.notes ?? null,
			input.planDate ?? null,
			createdAt,
			observationsJson,
		)
		.run();

	if (input.queenSeen) {
		const hiveRows = await db
			.prepare("SELECT id, queen_year FROM hives WHERE site_id = ? ORDER BY sort_order, id")
			.bind(input.siteId)
			.all<{ id: number; queen_year: number | null }>();
		const hive = hiveRows.results?.[input.hiveIndex];
		if (hive && hive.queen_year == null) {
			const year = new Date(input.inspectedAt).getFullYear();
			await db.prepare("UPDATE hives SET queen_year = ? WHERE id = ?").bind(year, hive.id).run();
		}
	}

	return (await getInspection(db, id))!;
}

// --- Treatments ---

function mapTreatment(row: {
	id: string;
	site_id: string;
	hive_index: number;
	product: string;
	applied_at: string;
	next_due_at: string | null;
	notes: string | null;
}): Treatment {
	return {
		id: row.id,
		siteId: row.site_id,
		hiveIndex: row.hive_index,
		product: row.product,
		appliedAt: row.applied_at,
		nextDueAt: row.next_due_at,
		notes: row.notes,
	};
}

export async function listTreatments(
	db: D1Database,
	opts: { siteId?: string; hiveIndex?: number; dueBefore?: string },
): Promise<Treatment[]> {
	let sql = "SELECT * FROM treatments WHERE 1=1";
	const binds: (string | number)[] = [];

	if (opts.siteId) {
		sql += " AND site_id = ?";
		binds.push(opts.siteId);
	}
	if (opts.hiveIndex !== undefined) {
		sql += " AND hive_index = ?";
		binds.push(opts.hiveIndex);
	}
	if (opts.dueBefore) {
		sql += " AND next_due_at IS NOT NULL AND next_due_at <= ?";
		binds.push(opts.dueBefore);
	}
	sql += " ORDER BY applied_at DESC";

	const rows = await db.prepare(sql).bind(...binds).all();
	return (rows.results ?? []).map((r) => mapTreatment(r as Parameters<typeof mapTreatment>[0]));
}

export async function listDueTreatments(db: D1Database, dueBefore: string): Promise<TreatmentDue[]> {
	const rows = await db
		.prepare(
			`SELECT t.*, s.name AS site_name FROM treatments t
			 JOIN sites s ON s.id = t.site_id
			 WHERE t.next_due_at IS NOT NULL AND t.next_due_at <= ?
			 ORDER BY t.next_due_at ASC`,
		)
		.bind(dueBefore)
		.all<{
			id: string;
			site_id: string;
			hive_index: number;
			product: string;
			applied_at: string;
			next_due_at: string | null;
			notes: string | null;
			site_name: string;
		}>();

	return (rows.results ?? []).map((r) => ({
		...mapTreatment(r),
		siteName: r.site_name,
	}));
}

export async function createTreatment(
	db: D1Database,
	input: {
		siteId: string;
		hiveIndex: number;
		product: string;
		appliedAt: string;
		notes?: string | null;
	},
): Promise<Treatment> {
	const id = crypto.randomUUID();
	const nextDue = nextDueDate(input.product, input.appliedAt);

	await db
		.prepare(
			"INSERT INTO treatments (id, site_id, hive_index, product, applied_at, next_due_at, notes) VALUES (?, ?, ?, ?, ?, ?, ?)",
		)
		.bind(id, input.siteId, input.hiveIndex, input.product, input.appliedAt, nextDue, input.notes ?? null)
		.run();

	const row = await db.prepare("SELECT * FROM treatments WHERE id = ?").bind(id).first();
	return mapTreatment(row as Parameters<typeof mapTreatment>[0]);
}

export async function deleteTreatment(db: D1Database, id: string): Promise<boolean> {
	const result = await db.prepare("DELETE FROM treatments WHERE id = ?").bind(id).run();
	return (result.meta.changes ?? 0) > 0;
}

// --- Harvests ---

function mapHarvest(row: {
	id: string;
	site_id: string;
	hive_index: number | null;
	harvested_at: string;
	frame_count: number;
	weight_lbs: number | null;
	notes: string | null;
	manifest_id: string | null;
}): Harvest {
	return {
		id: row.id,
		siteId: row.site_id,
		hiveIndex: row.hive_index,
		harvestedAt: row.harvested_at,
		frameCount: row.frame_count,
		weightLbs: row.weight_lbs,
		notes: row.notes,
		manifestId: row.manifest_id,
	};
}

export async function listHarvests(
	db: D1Database,
	opts: { siteId?: string; year?: number },
): Promise<Harvest[]> {
	let sql = "SELECT * FROM harvests WHERE 1=1";
	const binds: (string | number)[] = [];

	if (opts.siteId) {
		sql += " AND site_id = ?";
		binds.push(opts.siteId);
	}
	if (opts.year) {
		sql += " AND harvested_at LIKE ?";
		binds.push(`${opts.year}-%`);
	}
	sql += " ORDER BY harvested_at DESC";

	const rows = await db.prepare(sql).bind(...binds).all();
	return (rows.results ?? []).map((r) => mapHarvest(r as Parameters<typeof mapHarvest>[0]));
}

export async function createHarvest(
	db: D1Database,
	input: {
		siteId: string;
		hiveIndex?: number | null;
		harvestedAt: string;
		frameCount: number;
		weightLbs?: number | null;
		notes?: string | null;
		manifestId?: string | null;
	},
): Promise<Harvest> {
	const id = crypto.randomUUID();

	await db
		.prepare(
			"INSERT INTO harvests (id, site_id, hive_index, harvested_at, frame_count, weight_lbs, notes, manifest_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
		)
		.bind(
			id,
			input.siteId,
			input.hiveIndex ?? null,
			input.harvestedAt,
			input.frameCount,
			input.weightLbs ?? null,
			input.notes ?? null,
			input.manifestId ?? null,
		)
		.run();

	const row = await db.prepare("SELECT * FROM harvests WHERE id = ?").bind(id).first();
	return mapHarvest(row as Parameters<typeof mapHarvest>[0]);
}

export async function getHarvestTotalLbs(db: D1Database, year?: number): Promise<number> {
	const y = year ?? new Date().getFullYear();
	const row = await db
		.prepare("SELECT COALESCE(SUM(weight_lbs), 0) AS total FROM harvests WHERE harvested_at LIKE ?")
		.bind(`${y}-%`)
		.first<{ total: number }>();
	return row?.total ?? 0;
}

export async function getHarvestBySite(
	db: D1Database,
	year?: number,
): Promise<{ siteId: string; siteName: string; totalLbs: number; frameCount: number }[]> {
	const y = year ?? new Date().getFullYear();
	const rows = await db
		.prepare(
			`SELECT h.site_id AS site_id, s.name AS site_name,
				COALESCE(SUM(h.weight_lbs), 0) AS total_lbs,
				COALESCE(SUM(h.frame_count), 0) AS frame_count
			 FROM harvests h
			 JOIN sites s ON s.id = h.site_id
			 WHERE h.harvested_at LIKE ?
			 GROUP BY h.site_id
			 ORDER BY total_lbs DESC`,
		)
		.bind(`${y}-%`)
		.all<{ site_id: string; site_name: string; total_lbs: number; frame_count: number }>();

	return (rows.results ?? []).map((r) => ({
		siteId: r.site_id,
		siteName: r.site_name,
		totalLbs: r.total_lbs,
		frameCount: r.frame_count,
	}));
}

// --- Inventory ---

export async function listInventory(db: D1Database): Promise<InventoryItem[]> {
	const rows = await db
		.prepare("SELECT gear_id, quantity, par_level, updated_at FROM inventory ORDER BY gear_id")
		.all<{ gear_id: string; quantity: number; par_level: number; updated_at: string }>();

	return (rows.results ?? []).map((r) => ({
		gearId: r.gear_id,
		quantity: r.quantity,
		parLevel: r.par_level,
		updatedAt: r.updated_at,
	}));
}

export async function updateInventoryItem(
	db: D1Database,
	gearId: string,
	quantity: number,
	parLevel?: number,
): Promise<InventoryItem> {
	const now = new Date().toISOString();
	const existing = await db
		.prepare("SELECT par_level FROM inventory WHERE gear_id = ?")
		.bind(gearId)
		.first<{ par_level: number }>();

	const par = parLevel ?? existing?.par_level ?? 0;

	await db
		.prepare(
			"INSERT INTO inventory (gear_id, quantity, par_level, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(gear_id) DO UPDATE SET quantity = excluded.quantity, par_level = excluded.par_level, updated_at = excluded.updated_at",
		)
		.bind(gearId, quantity, par, now)
		.run();

	return { gearId, quantity, parLevel: par, updatedAt: now };
}

export async function adjustInventory(db: D1Database, gearId: string, delta: number): Promise<InventoryItem> {
	const row = await db
		.prepare("SELECT quantity, par_level FROM inventory WHERE gear_id = ?")
		.bind(gearId)
		.first<{ quantity: number; par_level: number }>();

	const current = row?.quantity ?? 0;
	const par = row?.par_level ?? 0;
	return updateInventoryItem(db, gearId, Math.max(0, current + delta), par);
}

// --- Attachments ---

export async function createAttachment(
	db: D1Database,
	input: { parentType: string; parentId: string; r2Key: string; contentType: string },
): Promise<{ id: string; parentType: string; parentId: string; r2Key: string; contentType: string; createdAt: string }> {
	const id = crypto.randomUUID();
	const createdAt = new Date().toISOString();

	await db
		.prepare(
			"INSERT INTO attachments (id, parent_type, parent_id, r2_key, content_type, created_at) VALUES (?, ?, ?, ?, ?, ?)",
		)
		.bind(id, input.parentType, input.parentId, input.r2Key, input.contentType, createdAt)
		.run();

	return { id, parentType: input.parentType, parentId: input.parentId, r2Key: input.r2Key, contentType: input.contentType, createdAt };
}

export async function listAttachments(
	db: D1Database,
	parentType: string,
	parentId: string,
): Promise<{ id: string; contentType: string; createdAt: string; r2Key: string }[]> {
	const rows = await db
		.prepare("SELECT id, r2_key, content_type, created_at FROM attachments WHERE parent_type = ? AND parent_id = ? ORDER BY created_at")
		.bind(parentType, parentId)
		.all<{ id: string; r2_key: string; content_type: string; created_at: string }>();

	return (rows.results ?? []).map((r) => ({
		id: r.id,
		r2Key: r.r2_key,
		contentType: r.content_type,
		createdAt: r.created_at,
	}));
}

export async function getAttachmentMeta(db: D1Database, id: string) {
	return db
		.prepare("SELECT id, parent_type, parent_id, r2_key, content_type, created_at FROM attachments WHERE id = ?")
		.bind(id)
		.first<{ id: string; parent_type: string; parent_id: string; r2_key: string; content_type: string; created_at: string }>();
}

export async function countOverdueTreatments(db: D1Database): Promise<number> {
	const today = todayDate();
	const row = await db
		.prepare("SELECT COUNT(*) AS cnt FROM treatments WHERE next_due_at IS NOT NULL AND next_due_at <= ?")
		.bind(today)
		.first<{ cnt: number }>();
	return row?.cnt ?? 0;
}

function mapChatMessage(row: {
	id: string;
	site_id: string | null;
	site_name: string | null;
	author_name: string;
	body: string;
	created_at: string;
}): ChatMessage {
	return {
		id: row.id,
		siteId: row.site_id,
		siteName: row.site_name,
		authorName: row.author_name,
		body: row.body,
		createdAt: row.created_at,
	};
}

export async function listChatMessages(
	db: D1Database,
	opts: { siteId?: string | null; limit?: number },
): Promise<ChatMessage[]> {
	const limit = Math.min(Math.max(opts.limit ?? 80, 1), 200);
	const siteId = opts.siteId;

	let sql = `
		SELECT m.id, m.site_id, s.name AS site_name, m.author_name, m.body, m.created_at
		FROM chat_messages m
		LEFT JOIN sites s ON s.id = m.site_id
		WHERE `;
	const binds: (string | number)[] = [];

	if (siteId) {
		sql += "m.site_id = ?";
		binds.push(siteId);
	} else {
		sql += "m.site_id IS NULL";
	}

	sql += " ORDER BY m.created_at DESC LIMIT ?";
	binds.push(limit);

	const rows = await db.prepare(sql).bind(...binds).all();
	const messages = (rows.results ?? []).map((r) =>
		mapChatMessage(r as Parameters<typeof mapChatMessage>[0]),
	);
	return messages.reverse();
}

export async function createChatMessage(
	db: D1Database,
	input: { siteId?: string | null; authorName: string; body: string },
): Promise<ChatMessage> {
	const id = crypto.randomUUID();
	const createdAt = new Date().toISOString();
	const siteId = input.siteId ?? null;
	const authorName = input.authorName.trim();
	const body = input.body.trim();

	if (!authorName) throw new Error("authorName is required");
	if (!body) throw new Error("body is required");
	if (body.length > 4000) throw new Error("Message too long");

	if (siteId) {
		const site = await getSite(db, siteId);
		if (!site) throw new Error("Site not found");
	}

	await db
		.prepare(
			"INSERT INTO chat_messages (id, site_id, author_name, body, created_at) VALUES (?, ?, ?, ?, ?)",
		)
		.bind(id, siteId, authorName, body, createdAt)
		.run();

	const row = await db
		.prepare(
			`SELECT m.id, m.site_id, s.name AS site_name, m.author_name, m.body, m.created_at
			 FROM chat_messages m
			 LEFT JOIN sites s ON s.id = m.site_id
			 WHERE m.id = ?`,
		)
		.bind(id)
		.first();

	return mapChatMessage(row as Parameters<typeof mapChatMessage>[0]);
}
