CREATE TABLE IF NOT EXISTS treatments (
	id TEXT PRIMARY KEY,
	site_id TEXT NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
	hive_index INTEGER NOT NULL,
	product TEXT NOT NULL,
	applied_at TEXT NOT NULL,
	next_due_at TEXT,
	notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_treatments_next_due ON treatments(next_due_at);
CREATE INDEX IF NOT EXISTS idx_treatments_site_hive ON treatments(site_id, hive_index);
