CREATE TABLE decks (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    language_id INTEGER NOT NULL REFERENCES languages(id) ON DELETE RESTRICT,
    owner_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL CHECK (LENGTH(TRIM(name)) > 0),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_decks_language_id ON decks (language_id);
CREATE INDEX idx_decks_owner_id ON decks (owner_id);

CREATE TABLE deck_contents (
    deck_id INTEGER NOT NULL REFERENCES decks(id) ON DELETE CASCADE,
    content_id INTEGER NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
    sort_order INTEGER NOT NULL CHECK (sort_order > 0),
    PRIMARY KEY (deck_id, content_id)
);

CREATE INDEX idx_deck_contents_content_id ON deck_contents (content_id);