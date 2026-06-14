CREATE TABLE IF NOT EXISTS sites (
	id TEXT PRIMARY KEY,
	name TEXT NOT NULL,
	address TEXT NOT NULL,
	constraints_json TEXT NOT NULL DEFAULT '[]',
	sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS hives (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	site_id TEXT NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
	deep_brood_boxes INTEGER NOT NULL,
	honey_supers INTEGER NOT NULL,
	frames_per_box INTEGER NOT NULL DEFAULT 10,
	sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS day_plans (
	plan_date TEXT PRIMARY KEY,
	created_at TEXT NOT NULL,
	updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS plan_tasks (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	plan_date TEXT NOT NULL REFERENCES day_plans(plan_date) ON DELETE CASCADE,
	site_id TEXT NOT NULL,
	playbook_id TEXT NOT NULL,
	variables_json TEXT NOT NULL DEFAULT '{}',
	sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_hives_site_id ON hives(site_id);
CREATE INDEX IF NOT EXISTS idx_plan_tasks_plan_date ON plan_tasks(plan_date);
