CREATE TABLE content_items (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    language_id INTEGER NOT NULL REFERENCES languages(id) ON DELETE RESTRICT,
    content_type_id INTEGER NOT NULL REFERENCES content_types(id) ON DELETE RESTRICT,
    text TEXT NOT NULL CHECK (LENGTH(TRIM(text)) > 0),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_content_items_language_id
    ON content_items (language_id);

CREATE INDEX idx_content_items_content_type_id
    ON content_items (content_type_id);