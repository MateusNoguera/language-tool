ALTER TABLE deck_contents
    ADD COLUMN flashcard_parent_id INTEGER,
    ADD COLUMN flashcard_root_id INTEGER GENERATED ALWAYS AS (
        CASE WHEN flashcard_parent_id IS NULL THEN content_id END
    ) STORED;

ALTER TABLE deck_contents
    ADD CONSTRAINT uq_flashcard_root UNIQUE (deck_id, flashcard_root_id),
    ADD CONSTRAINT fk_flashcard_parent
        FOREIGN KEY (deck_id, flashcard_parent_id)
        REFERENCES deck_contents (deck_id, flashcard_root_id)
        ON DELETE SET NULL (flashcard_parent_id);