CREATE TABLE IF NOT EXISTS attachments (
	id TEXT PRIMARY KEY,
	parent_type TEXT NOT NULL,
	parent_id TEXT NOT NULL,
	r2_key TEXT NOT NULL,
	content_type TEXT NOT NULL DEFAULT 'image/jpeg',
	created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_attachments_parent ON attachments(parent_type, parent_id);
