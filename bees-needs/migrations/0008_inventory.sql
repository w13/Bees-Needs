CREATE TABLE IF NOT EXISTS inventory (
	gear_id TEXT PRIMARY KEY,
	quantity INTEGER NOT NULL DEFAULT 0,
	par_level INTEGER NOT NULL DEFAULT 0,
	updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO inventory (gear_id, quantity, par_level, updated_at) VALUES
	('bottom-board', 5, 2, datetime('now')),
	('deep-box', 10, 4, datetime('now')),
	('frames', 50, 20, datetime('now')),
	('inner-cover', 5, 2, datetime('now')),
	('telescoping-lid', 5, 2, datetime('now')),
	('queen-cage', 3, 1, datetime('now')),
	('hive-tool', 3, 1, datetime('now')),
	('smoker', 2, 1, datetime('now')),
	('apivar-strips', 20, 10, datetime('now')),
	('nitrile-gloves', 10, 4, datetime('now')),
	('respirator', 2, 1, datetime('now')),
	('bee-brush', 2, 1, datetime('now')),
	('fume-board', 2, 1, datetime('now')),
	('buckets', 6, 3, datetime('now')),
	('strainer', 2, 1, datetime('now')),
	('frame-grip', 2, 1, datetime('now')),
	('notebook', 3, 1, datetime('now')),
	('honey-super', 8, 4, datetime('now')),
	('foundation', 30, 10, datetime('now'));
