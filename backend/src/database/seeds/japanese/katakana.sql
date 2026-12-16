CREATE TEMP TABLE seed_katakana (
    character TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    romaji TEXT NOT NULL,
    stroke_count SMALLINT,
    sort_order INTEGER NOT NULL
) ON COMMIT DROP;

INSERT INTO seed_katakana (character, category, romaji, stroke_count, sort_order)
VALUES
    -- Basic
    ('ア', 'basic', 'a', 2, 1),
    ('イ', 'basic', 'i', 2, 2),
    ('ウ', 'basic', 'u', 3, 3),
    ('エ', 'basic', 'e', 3, 4),
    ('オ', 'basic', 'o', 3, 5),
    ('カ', 'basic', 'ka', 2, 6),
    ('キ', 'basic', 'ki', 3, 7),
    ('ク', 'basic', 'ku', 2, 8),
    ('ケ', 'basic', 'ke', 3, 9),
    ('コ', 'basic', 'ko', 2, 10),
    ('サ', 'basic', 'sa', 3, 11),
    ('シ', 'basic', 'shi', 3, 12),
    ('ス', 'basic', 'su', 2, 13),
    ('セ', 'basic', 'se', 2, 14),
    ('ソ', 'basic', 'so', 2, 15),
    ('タ', 'basic', 'ta', 3, 16),
    ('チ', 'basic', 'chi', 3, 17),
    ('ツ', 'basic', 'tsu', 3, 18),
    ('テ', 'basic', 'te', 3, 19),
    ('ト', 'basic', 'to', 2, 20),
    ('ナ', 'basic', 'na', 2, 21),
    ('ニ', 'basic', 'ni', 2, 22),
    ('ヌ', 'basic', 'nu', 2, 23),
    ('ネ', 'basic', 'ne', 4, 24),
    ('ノ', 'basic', 'no', 1, 25),
    ('ハ', 'basic', 'ha', 2, 26),
    ('ヒ', 'basic', 'hi', 2, 27),
    ('フ', 'basic', 'fu', 1, 28),
    ('ヘ', 'basic', 'he', 1, 29),
    ('ホ', 'basic', 'ho', 4, 30),
    ('マ', 'basic', 'ma', 2, 31),
    ('ミ', 'basic', 'mi', 3, 32),
    ('ム', 'basic', 'mu', 2, 33),
    ('メ', 'basic', 'me', 2, 34),
    ('モ', 'basic', 'mo', 3, 35),
    ('ヤ', 'basic', 'ya', 2, 36),
    ('ユ', 'basic', 'yu', 2, 37),
    ('ヨ', 'basic', 'yo', 3, 38),
    ('ラ', 'basic', 'ra', 2, 39),
    ('リ', 'basic', 'ri', 2, 40),
    ('ル', 'basic', 'ru', 2, 41),
    ('レ', 'basic', 're', 1, 42),
    ('ロ', 'basic', 'ro', 3, 43),
    ('ワ', 'basic', 'wa', 2, 44),
    ('ヲ', 'basic', 'wo', 3, 45),
    ('ン', 'basic', 'n', 2, 46),

    -- Dakuten
    ('ガ', 'dakuten', 'ga', 4, 1),
    ('ギ', 'dakuten', 'gi', 5, 2),
    ('グ', 'dakuten', 'gu', 4, 3),
    ('ゲ', 'dakuten', 'ge', 5, 4),
    ('ゴ', 'dakuten', 'go', 4, 5),
    ('ザ', 'dakuten', 'za', 5, 6),
    ('ジ', 'dakuten', 'ji', 5, 7),
    ('ズ', 'dakuten', 'zu', 4, 8),
    ('ゼ', 'dakuten', 'ze', 4, 9),
    ('ゾ', 'dakuten', 'zo', 4, 10),
    ('ダ', 'dakuten', 'da', 5, 11),
    ('ヂ', 'dakuten', 'ji', 5, 12),
    ('ヅ', 'dakuten', 'zu', 5, 13),
    ('デ', 'dakuten', 'de', 5, 14),
    ('ド', 'dakuten', 'do', 4, 15),
    ('バ', 'dakuten', 'ba', 4, 16),
    ('ビ', 'dakuten', 'bi', 4, 17),
    ('ブ', 'dakuten', 'bu', 3, 18),
    ('ベ', 'dakuten', 'be', 3, 19),
    ('ボ', 'dakuten', 'bo', 6, 20),

    -- Handakuten
    ('パ', 'handakuten', 'pa', 3, 1),
    ('ピ', 'handakuten', 'pi', 3, 2),
    ('プ', 'handakuten', 'pu', 2, 3),
    ('ペ', 'handakuten', 'pe', 2, 4),
    ('ポ', 'handakuten', 'po', 5, 5),

    -- Yoon
    ('キャ', 'yoon', 'kya', NULL, 1),
    ('キュ', 'yoon', 'kyu', NULL, 2),
    ('キョ', 'yoon', 'kyo', NULL, 3),
    ('シャ', 'yoon', 'sha', NULL, 4),
    ('シュ', 'yoon', 'shu', NULL, 5),
    ('ショ', 'yoon', 'sho', NULL, 6),
    ('チャ', 'yoon', 'cha', NULL, 7),
    ('チュ', 'yoon', 'chu', NULL, 8),
    ('チョ', 'yoon', 'cho', NULL, 9),
    ('ニャ', 'yoon', 'nya', NULL, 10),
    ('ニュ', 'yoon', 'nyu', NULL, 11),
    ('ニョ', 'yoon', 'nyo', NULL, 12),
    ('ヒャ', 'yoon', 'hya', NULL, 13),
    ('ヒュ', 'yoon', 'hyu', NULL, 14),
    ('ヒョ', 'yoon', 'hyo', NULL, 15),
    ('ミャ', 'yoon', 'mya', NULL, 16),
    ('ミュ', 'yoon', 'myu', NULL, 17),
    ('ミョ', 'yoon', 'myo', NULL, 18),
    ('リャ', 'yoon', 'rya', NULL, 19),
    ('リュ', 'yoon', 'ryu', NULL, 20),
    ('リョ', 'yoon', 'ryo', NULL, 21),
    ('ギャ', 'yoon', 'gya', NULL, 22),
    ('ギュ', 'yoon', 'gyu', NULL, 23),
    ('ギョ', 'yoon', 'gyo', NULL, 24),
    ('ジャ', 'yoon', 'ja', NULL, 25),
    ('ジュ', 'yoon', 'ju', NULL, 26),
    ('ジョ', 'yoon', 'jo', NULL, 27),
    ('ビャ', 'yoon', 'bya', NULL, 28),
    ('ビュ', 'yoon', 'byu', NULL, 29),
    ('ビョ', 'yoon', 'byo', NULL, 30),
    ('ピャ', 'yoon', 'pya', NULL, 31),
    ('ピュ', 'yoon', 'pyu', NULL, 32),
    ('ピョ', 'yoon', 'pyo', NULL, 33),

    -- Extended
    ('イェ', 'extended', 'ye', NULL, 1),
    ('ウィ', 'extended', 'wi', NULL, 2),
    ('ウェ', 'extended', 'we', NULL, 3),
    ('ウォ', 'extended', 'wo', NULL, 4),
    ('ヴ', 'extended', 'vu', 5, 5),
    ('ヴァ', 'extended', 'va', NULL, 6),
    ('ヴィ', 'extended', 'vi', NULL, 7),
    ('ヴェ', 'extended', 've', NULL, 8),
    ('ヴォ', 'extended', 'vo', NULL, 9),
    ('ヴュ', 'extended', 'vyu', NULL, 10),
    ('シェ', 'extended', 'she', NULL, 11),
    ('ジェ', 'extended', 'je', NULL, 12),
    ('チェ', 'extended', 'che', NULL, 13),
    ('ティ', 'extended', 'ti', NULL, 14),
    ('ディ', 'extended', 'di', NULL, 15),
    ('トゥ', 'extended', 'tu', NULL, 16),
    ('ドゥ', 'extended', 'du', NULL, 17),
    ('テュ', 'extended', 'tyu', NULL, 18),
    ('デュ', 'extended', 'dyu', NULL, 19),
    ('ツァ', 'extended', 'tsa', NULL, 20),
    ('ツィ', 'extended', 'tsi', NULL, 21),
    ('ツェ', 'extended', 'tse', NULL, 22),
    ('ツォ', 'extended', 'tso', NULL, 23),
    ('ファ', 'extended', 'fa', NULL, 24),
    ('フィ', 'extended', 'fi', NULL, 25),
    ('フェ', 'extended', 'fe', NULL, 26),
    ('フォ', 'extended', 'fo', NULL, 27),
    ('フュ', 'extended', 'fyu', NULL, 28),
    ('クァ', 'extended', 'kwa', NULL, 29),
    ('クィ', 'extended', 'kwi', NULL, 30),
    ('クェ', 'extended', 'kwe', NULL, 31),
    ('クォ', 'extended', 'kwo', NULL, 32),
    ('グァ', 'extended', 'gwa', NULL, 33),
    ('スィ', 'extended', 'si', NULL, 34),
    ('ズィ', 'extended', 'zi', NULL, 35),
    ('ウァ', 'extended', 'wa', NULL, 36),
    ('ー', 'extended', '-', 1, 37);

-- Insert missing central content records
INSERT INTO content_items (language_id, content_type_id, text)
SELECT
    l.id,
    ct.id,
    sk.character
FROM seed_katakana AS sk
CROSS JOIN languages AS l
CROSS JOIN content_types AS ct
WHERE l.code = 'ja'
    AND ct.code = 'kana'
    AND NOT EXISTS (
        SELECT 1
        FROM content_items AS ci
        WHERE ci.language_id = l.id
            AND ci.content_type_id = ct.id
            AND ci.text = sk.character
    );

-- Insert or update specialized kana records
INSERT INTO kana (content_id, script, category, romaji, stroke_count, sort_order)
SELECT
    ci.id,
    'katakana',
    sk.category,
    sk.romaji,
    sk.stroke_count,
    sk.sort_order
FROM seed_katakana AS sk
INNER JOIN content_items AS ci ON ci.text = sk.character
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