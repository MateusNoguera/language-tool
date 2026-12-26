ALTER TABLE user_decks
    ADD COLUMN new_cards_per_day INTEGER NOT NULL DEFAULT 10
    CONSTRAINT user_decks_new_cards_per_day_check CHECK (new_cards_per_day >= 0);