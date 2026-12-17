CREATE TABLE user_study_cards (
    id UUID PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content_id INTEGER NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
    study_mode TEXT NOT NULL,
    fsrs_model SMALLINT NOT NULL DEFAULT 7,
    stability DOUBLE PRECISION NOT NULL,
    stability_fast DOUBLE PRECISION NOT NULL,
    difficulty DOUBLE PRECISION NOT NULL,
    due_at TIMESTAMPTZ NOT NULL,
    last_review_at TIMESTAMPTZ,
    state SMALLINT NOT NULL,
    schedule_status TEXT NOT NULL,
    reps INTEGER NOT NULL CHECK (reps >= 0),
    lapses INTEGER NOT NULL CHECK (lapses >= 0),
    scheduled_days DOUBLE PRECISION NOT NULL,
    learning_step INTEGER NOT NULL CHECK (learning_step >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, content_id, study_mode)
);

CREATE INDEX idx_user_study_cards_due
    ON user_study_cards (user_id, study_mode, due_at);