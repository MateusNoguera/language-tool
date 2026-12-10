CREATE TABLE kana (
    content_id INTEGER PRIMARY KEY REFERENCES content_items(id) ON DELETE CASCADE,
    script TEXT NOT NULL CHECK (script IN ('hiragana', 'katakana')),
    category TEXT NOT NULL CHECK (category IN ('basic', 'dakuten', 'handakuten', 'yoon', 'extended', 'small')),
    romaji TEXT NOT NULL CHECK (LENGTH(TRIM(romaji)) > 0),
    stroke_count SMALLINT CHECK (stroke_count > 0),
    sort_order INTEGER NOT NULL CHECK (sort_order > 0)
);