DO $$
DECLARE
    japanese_id INTEGER;
    hiragana_deck_id INTEGER;
    katakana_deck_id INTEGER;
    radicals_deck_id INTEGER;
BEGIN
    SELECT id INTO STRICT japanese_id FROM languages WHERE code = 'ja';

    -- Create missing predefined decks
    INSERT INTO decks (language_id, name)
    SELECT japanese_id, d.name
    FROM (VALUES
        ('Hiragana'),
        ('Katakana'),
        ('Radicais')
    ) AS d(name)
    WHERE NOT EXISTS (
        SELECT 1
        FROM decks
        WHERE language_id = japanese_id
            AND owner_id IS NULL
            AND name = d.name
    );

    -- Retrieve deck identifiers
    SELECT id INTO STRICT hiragana_deck_id
    FROM decks
    WHERE language_id = japanese_id AND owner_id IS NULL AND name = 'Hiragana';

    SELECT id INTO STRICT katakana_deck_id
    FROM decks
    WHERE language_id = japanese_id AND owner_id IS NULL AND name = 'Katakana';

    SELECT id INTO STRICT radicals_deck_id
    FROM decks
    WHERE language_id = japanese_id AND owner_id IS NULL AND name = 'Radicais';

    -- Associate Hiragana content
    INSERT INTO deck_contents (deck_id, content_id, sort_order)
    SELECT
        hiragana_deck_id,
        k.content_id,
        ROW_NUMBER() OVER (
            ORDER BY
                CASE k.category
                    WHEN 'basic' THEN 1
                    WHEN 'dakuten' THEN 2
                    WHEN 'handakuten' THEN 3
                    WHEN 'yoon' THEN 4
                    WHEN 'extended' THEN 5
                    ELSE 6
                END,
                k.sort_order,
                k.content_id
        )::INTEGER
    FROM kana AS k
    INNER JOIN content_items AS ci ON ci.id = k.content_id
    WHERE k.script = 'hiragana'
        AND ci.language_id = japanese_id
        AND ci.is_active = TRUE
    ON CONFLICT (deck_id, content_id) DO NOTHING;

    -- Associate Katakana content
    INSERT INTO deck_contents (deck_id, content_id, sort_order)
    SELECT
        katakana_deck_id,
        k.content_id,
        ROW_NUMBER() OVER (
            ORDER BY
                CASE k.category
                    WHEN 'basic' THEN 1
                    WHEN 'dakuten' THEN 2
                    WHEN 'handakuten' THEN 3
                    WHEN 'yoon' THEN 4
                    WHEN 'extended' THEN 5
                    ELSE 6
                END,
                k.sort_order,
                k.content_id
        )::INTEGER
    FROM kana AS k
    INNER JOIN content_items AS ci ON ci.id = k.content_id
    WHERE k.script = 'katakana'
        AND ci.language_id = japanese_id
        AND ci.is_active = TRUE
    ON CONFLICT (deck_id, content_id) DO NOTHING;

    -- Associate radical content
    INSERT INTO deck_contents (deck_id, content_id, sort_order)
    SELECT
        radicals_deck_id,
        r.content_id,
        ROW_NUMBER() OVER (ORDER BY r.content_id)::INTEGER
    FROM radicals AS r
    INNER JOIN content_items AS ci ON ci.id = r.content_id
    WHERE ci.language_id = japanese_id
        AND ci.is_active = TRUE
    ON CONFLICT (deck_id, content_id) DO NOTHING;

    -- Group radicals with identical visual forms
    WITH deck_radicals AS (
        SELECT dc.content_id, ci.text, r.kangxi_number
        FROM deck_contents AS dc
        INNER JOIN content_items AS ci ON ci.id = dc.content_id
        INNER JOIN radicals AS r ON r.content_id = ci.id
        WHERE dc.deck_id = radicals_deck_id
    )
    UPDATE deck_contents AS dc
    SET flashcard_parent_id = main.content_id
    FROM (VALUES
        ('月', 74, 130),
        ('阝', 170, 163)
    ) AS g(symbol, main_number, extra_number)
    INNER JOIN deck_radicals AS main
        ON main.text = g.symbol AND main.kangxi_number = g.main_number
    INNER JOIN deck_radicals AS extra
        ON extra.text = g.symbol AND extra.kangxi_number = g.extra_number
    WHERE dc.deck_id = radicals_deck_id
        AND dc.content_id = extra.content_id
        AND dc.flashcard_parent_id IS DISTINCT FROM main.content_id;
END;
$$;