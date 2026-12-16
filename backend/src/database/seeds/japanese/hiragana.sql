CREATE TEMP TABLE seed_hiragana (
    character TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    romaji TEXT NOT NULL,
    stroke_count SMALLINT,
    sort_order INTEGER NOT NULL
) ON COMMIT DROP;

INSERT INTO seed_hiragana (character, category, romaji, stroke_count, sort_order)
VALUES
    -- Basic
    ('あ', 'basic', 'a', 3, 1),
    ('い', 'basic', 'i', 2, 2),
    ('う', 'basic', 'u', 2, 3),
    ('え', 'basic', 'e', 2, 4),
    ('お', 'basic', 'o', 3, 5),
    ('か', 'basic', 'ka', 3, 6),
    ('き', 'basic', 'ki', 4, 7),
    ('く', 'basic', 'ku', 1, 8),
    ('け', 'basic', 'ke', 3, 9),
    ('こ', 'basic', 'ko', 2, 10),
    ('さ', 'basic', 'sa', 3, 11),
    ('し', 'basic', 'shi', 1, 12),
    ('す', 'basic', 'su', 2, 13),
    ('せ', 'basic', 'se', 3, 14),
    ('そ', 'basic', 'so', 1, 15),
    ('た', 'basic', 'ta', 4, 16),
    ('ち', 'basic', 'chi', 2, 17),
    ('つ', 'basic', 'tsu', 1, 18),
    ('て', 'basic', 'te', 1, 19),
    ('と', 'basic', 'to', 2, 20),
    ('な', 'basic', 'na', 4, 21),
    ('に', 'basic', 'ni', 3, 22),
    ('ぬ', 'basic', 'nu', 2, 23),
    ('ね', 'basic', 'ne', 2, 24),
    ('の', 'basic', 'no', 1, 25),
    ('は', 'basic', 'ha', 3, 26),
    ('ひ', 'basic', 'hi', 1, 27),
    ('ふ', 'basic', 'fu', 4, 28),
    ('へ', 'basic', 'he', 1, 29),
    ('ほ', 'basic', 'ho', 4, 30),
    ('ま', 'basic', 'ma', 3, 31),
    ('み', 'basic', 'mi', 2, 32),
    ('む', 'basic', 'mu', 3, 33),
    ('め', 'basic', 'me', 2, 34),
    ('も', 'basic', 'mo', 3, 35),
    ('や', 'basic', 'ya', 3, 36),
    ('ゆ', 'basic', 'yu', 2, 37),
    ('よ', 'basic', 'yo', 2, 38),
    ('ら', 'basic', 'ra', 2, 39),
    ('り', 'basic', 'ri', 2, 40),
    ('る', 'basic', 'ru', 1, 41),
    ('れ', 'basic', 're', 2, 42),
    ('ろ', 'basic', 'ro', 1, 43),
    ('わ', 'basic', 'wa', 2, 44),
    ('を', 'basic', 'wo', 3, 45),
    ('ん', 'basic', 'n', 1, 46),

    -- Dakuten
    ('が', 'dakuten', 'ga', 5, 1),
    ('ぎ', 'dakuten', 'gi', 6, 2),
    ('ぐ', 'dakuten', 'gu', 3, 3),
    ('げ', 'dakuten', 'ge', 5, 4),
    ('ご', 'dakuten', 'go', 4, 5),
    ('ざ', 'dakuten', 'za', 5, 6),
    ('じ', 'dakuten', 'ji', 3, 7),
    ('ず', 'dakuten', 'zu', 4, 8),
    ('ぜ', 'dakuten', 'ze', 5, 9),
    ('ぞ', 'dakuten', 'zo', 3, 10),
    ('だ', 'dakuten', 'da', 6, 11),
    ('ぢ', 'dakuten', 'ji', 4, 12),
    ('づ', 'dakuten', 'zu', 3, 13),
    ('で', 'dakuten', 'de', 3, 14),
    ('ど', 'dakuten', 'do', 4, 15),
    ('ば', 'dakuten', 'ba', 5, 16),
    ('び', 'dakuten', 'bi', 3, 17),
    ('ぶ', 'dakuten', 'bu', 6, 18),
    ('べ', 'dakuten', 'be', 3, 19),
    ('ぼ', 'dakuten', 'bo', 6, 20),

    -- Handakuten
    ('ぱ', 'handakuten', 'pa', 4, 1),
    ('ぴ', 'handakuten', 'pi', 2, 2),
    ('ぷ', 'handakuten', 'pu', 5, 3),
    ('ぺ', 'handakuten', 'pe', 2, 4),
    ('ぽ', 'handakuten', 'po', 5, 5),

    -- Yoon
    ('きゃ', 'yoon', 'kya', NULL, 1),
    ('きゅ', 'yoon', 'kyu', NULL, 2),
    ('きょ', 'yoon', 'kyo', NULL, 3),
    ('しゃ', 'yoon', 'sha', NULL, 4),
    ('しゅ', 'yoon', 'shu', NULL, 5),
    ('しょ', 'yoon', 'sho', NULL, 6),
    ('ちゃ', 'yoon', 'cha', NULL, 7),
    ('ちゅ', 'yoon', 'chu', NULL, 8),
    ('ちょ', 'yoon', 'cho', NULL, 9),
    ('にゃ', 'yoon', 'nya', NULL, 10),
    ('にゅ', 'yoon', 'nyu', NULL, 11),
    ('にょ', 'yoon', 'nyo', NULL, 12),
    ('ひゃ', 'yoon', 'hya', NULL, 13),
    ('ひゅ', 'yoon', 'hyu', NULL, 14),
    ('ひょ', 'yoon', 'hyo', NULL, 15),
    ('みゃ', 'yoon', 'mya', NULL, 16),
    ('みゅ', 'yoon', 'myu', NULL, 17),
    ('みょ', 'yoon', 'myo', NULL, 18),
    ('りゃ', 'yoon', 'rya', NULL, 19),
    ('りゅ', 'yoon', 'ryu', NULL, 20),
    ('りょ', 'yoon', 'ryo', NULL, 21),
    ('ぎゃ', 'yoon', 'gya', NULL, 22),
    ('ぎゅ', 'yoon', 'gyu', NULL, 23),
    ('ぎょ', 'yoon', 'gyo', NULL, 24),
    ('じゃ', 'yoon', 'ja', NULL, 25),
    ('じゅ', 'yoon', 'ju', NULL, 26),
    ('じょ', 'yoon', 'jo', NULL, 27),
    ('びゃ', 'yoon', 'bya', NULL, 28),
    ('びゅ', 'yoon', 'byu', NULL, 29),
    ('びょ', 'yoon', 'byo', NULL, 30),
    ('ぴゃ', 'yoon', 'pya', NULL, 31),
    ('ぴゅ', 'yoon', 'pyu', NULL, 32),
    ('ぴょ', 'yoon', 'pyo', NULL, 33),

    -- Extended
    ('ゔ', 'extended', 'vu', 4, 1);

-- Insert missing central content records
INSERT INTO content_items (language_id, content_type_id, text)
SELECT
    l.id,
    ct.id,
    sh.character
FROM seed_hiragana AS sh
CROSS JOIN languages AS l
CROSS JOIN content_types AS ct
WHERE l.code = 'ja'
    AND ct.code = 'kana'
    AND NOT EXISTS (
        SELECT 1
        FROM content_items AS ci
        WHERE ci.language_id = l.id
            AND ci.content_type_id = ct.id
            AND ci.text = sh.character
    );

-- Insert or update specialized kana records
INSERT INTO kana (content_id, script, category, romaji, stroke_count, sort_order)
SELECT
    ci.id,
    'hiragana',
    sh.category,
    sh.romaji,
    sh.stroke_count,
    sh.sort_order
FROM seed_hiragana AS sh
INNER JOIN content_items AS ci ON ci.text = sh.character
INNER JOIN languages AS l ON l.id = ci.language_id
INNER JOIN content_types AS ct ON ct.id = ci.content_type_id
WHERE l.code = 'ja'
    AND ct.code = 'kana'
ON CONFLICT (content_id) DO UPDATE SET
    script = EXCLUDED.script,
    category = EXCLUDED.category,
    romaji = EXCLUDED.romaji,
    stroke_count = EXCLUDED.stroke_count,
    sort_order = EXCLUDED.sort_order;