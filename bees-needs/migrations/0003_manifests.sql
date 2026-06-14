CREATE TABLE IF NOT EXISTS manifests (
	id TEXT PRIMARY KEY,
	plan_date TEXT NOT NULL,
	generated_at TEXT NOT NULL,
	task_count INTEGER NOT NULL,
	data_json TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_manifests_generated_at ON manifests(generated_at DESC);
CREATE INDEX IF NOT EXISTS idx_manifests_plan_date ON manifests(plan_date);
