CREATE TABLE IF NOT EXISTS inspections (
	id TEXT PRIMARY KEY,
	site_id TEXT NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
	hive_index INTEGER NOT NULL,
	inspected_at TEXT NOT NULL,
	queen_seen INTEGER NOT NULL DEFAULT 0,
	brood_pattern TEXT,
	temperament TEXT,
	notes TEXT,
	plan_date TEXT,
	created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_inspections_site_hive ON inspections(site_id, hive_index);
CREATE INDEX IF NOT EXISTS idx_inspections_inspected_at ON inspections(inspected_at DESC);
