CREATE TABLE IF NOT EXISTS harvests (
	id TEXT PRIMARY KEY,
	site_id TEXT NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
	hive_index INTEGER,
	harvested_at TEXT NOT NULL,
	frame_count INTEGER NOT NULL,
	weight_lbs REAL,
	notes TEXT,
	manifest_id TEXT REFERENCES manifests(id)
);

CREATE INDEX IF NOT EXISTS idx_harvests_site ON harvests(site_id);
CREATE INDEX IF NOT EXISTS idx_harvests_harvested_at ON harvests(harvested_at DESC);
