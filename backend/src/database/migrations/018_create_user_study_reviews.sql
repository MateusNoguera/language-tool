CREATE TABLE user_study_reviews (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    card_id UUID NOT NULL REFERENCES user_study_cards(id) ON DELETE CASCADE,
    deck_id INTEGER REFERENCES decks(id) ON DELETE SET NULL,
    fsrs_model SMALLINT NOT NULL DEFAULT 7,
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 4),
    review_time TIMESTAMPTZ NOT NULL,
    stability DOUBLE PRECISION NOT NULL,
    stability_fast DOUBLE PRECISION NOT NULL,
    difficulty DOUBLE PRECISION NOT NULL,
    due_at TIMESTAMPTZ NOT NULL,
    last_review_at TIMESTAMPTZ,
    state SMALLINT NOT NULL,
    schedule_status TEXT NOT NULL,
    scheduled_days DOUBLE PRECISION NOT NULL,
    learning_step INTEGER NOT NULL CHECK (learning_step >= 0)
);

CREATE INDEX idx_user_study_reviews_card
    ON user_study_reviews (card_id, review_time);