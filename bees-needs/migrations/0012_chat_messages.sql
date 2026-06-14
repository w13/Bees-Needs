CREATE TABLE IF NOT EXISTS chat_messages (
	id TEXT PRIMARY KEY,
	site_id TEXT REFERENCES sites(id) ON DELETE CASCADE,
	author_name TEXT NOT NULL,
	body TEXT NOT NULL,
	created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_chat_messages_scope_created ON chat_messages(site_id, created_at DESC);
