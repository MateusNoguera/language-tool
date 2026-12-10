CREATE TABLE radicals (
    content_id INTEGER PRIMARY KEY REFERENCES content_items(id) ON DELETE CASCADE,
    name TEXT NOT NULL CHECK (LENGTH(TRIM(name)) > 0),
    kangxi_number SMALLINT NOT NULL UNIQUE CHECK (kangxi_number BETWEEN 1 AND 214),
    stroke_count SMALLINT NOT NULL CHECK (stroke_count > 0)
);