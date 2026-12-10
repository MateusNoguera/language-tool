CREATE TABLE content_meanings (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    content_id INTEGER NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
    language_id INTEGER NOT NULL REFERENCES languages(id) ON DELETE RESTRICT,
    meaning TEXT NOT NULL CHECK (LENGTH(TRIM(meaning)) > 0),
    sort_order INTEGER NOT NULL CHECK (sort_order > 0),
    UNIQUE (content_id, language_id, meaning),
    UNIQUE (content_id, language_id, sort_order)
);

CREATE INDEX idx_content_meanings_language_id
    ON content_meanings (language_id);