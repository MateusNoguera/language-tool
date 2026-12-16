CREATE TEMP TABLE seed_radicals (
    character TEXT NOT NULL,
    name TEXT NOT NULL,
    kangxi_number SMALLINT NOT NULL,
    stroke_count SMALLINT NOT NULL,
    meanings_pt TEXT[] NOT NULL,
    meanings_en TEXT[] NOT NULL,
    notes_pt TEXT,
    notes_en TEXT,
    PRIMARY KEY (character, kangxi_number)
) ON COMMIT DROP;

INSERT INTO seed_radicals (
    character, name, kangxi_number, stroke_count,
    meanings_pt, meanings_en, notes_pt, notes_en
)
VALUES
    ('人', 'ひと', 9, 2, ARRAY['Pessoa'], ARRAY['Person'], 'Forma tradicional. Também aparece como 亻 e 𠆢.', 'Traditional form. Also appears as 亻 and 𠆢.'),
    ('口', 'くち', 30, 3, ARRAY['Boca'], ARRAY['Mouth'], NULL, NULL),
    ('水', 'みず', 85, 4, ARRAY['Água'], ARRAY['Water'], 'Forma tradicional. Também aparece como 氵 e 氺.', 'Traditional form. Also appears as 氵 and 氺.'),
    ('木', 'き', 75, 4, ARRAY['Árvore', 'Madeira'], ARRAY['Tree', 'Wood'], NULL, NULL),
    ('手', 'て', 64, 4, ARRAY['Mão'], ARRAY['Hand'], 'Forma tradicional. Também aparece como 扌.', 'Traditional form. Also appears as 扌.'),
    ('心', 'こころ', 61, 4, ARRAY['Coração', 'Mente'], ARRAY['Heart', 'Mind'], 'Forma tradicional. Também aparece como 忄.', 'Traditional form. Also appears as 忄.'),
    ('言', 'ことば', 149, 7, ARRAY['Palavra', 'Fala'], ARRAY['Word', 'Speech'], NULL, NULL),
    ('糸', 'いと', 120, 6, ARRAY['Fio'], ARRAY['Thread'], NULL, NULL),
    ('日', 'ひ', 72, 4, ARRAY['Sol', 'Dia'], ARRAY['Sun', 'Day'], NULL, NULL),
    ('火', 'ひ', 86, 4, ARRAY['Fogo'], ARRAY['Fire'], 'Forma tradicional. Também aparece como 灬.', 'Traditional form. Also appears as 灬.'),
    ('土', 'つち', 32, 3, ARRAY['Terra', 'Solo'], ARRAY['Earth', 'Soil'], NULL, NULL),
    ('艸', 'くさ', 140, 6, ARRAY['Grama', 'Vegetação'], ARRAY['Grass', 'Vegetation'], 'Forma tradicional. 艹 é mais frequente no japonês moderno.', 'Traditional form. 艹 is more common in modern Japanese.'),
    ('辵', 'しんにょう', 162, 7, ARRAY['Deslocamento', 'Avançar'], ARRAY['Movement', 'Advance'], 'Forma tradicional. Geralmente aparece como 辶.', 'Traditional form. Usually appears as 辶.'),
    ('女', 'おんな', 38, 3, ARRAY['Mulher'], ARRAY['Woman'], NULL, NULL),
    ('金', 'かね', 167, 8, ARRAY['Ouro', 'Metal'], ARRAY['Gold', 'Metal'], NULL, NULL),
    ('宀', 'うかんむり', 40, 3, ARRAY['Telhado'], ARRAY['Roof'], 'Encontrado na parte superior, como em 家 e 安.', 'Found at the top, as in 家 and 安.'),
    ('肉', 'にく', 130, 6, ARRAY['Carne'], ARRAY['Flesh', 'Meat'], 'Pode assumir uma forma semelhante a 月.', 'Can take a form resembling 月.'),
    ('刀', 'かたな', 18, 2, ARRAY['Faca', 'Espada'], ARRAY['Knife', 'Sword'], 'Forma tradicional. Também aparece como 刂.', 'Traditional form. Also appears as 刂.'),
    ('力', 'ちから', 19, 2, ARRAY['Força', 'Poder'], ARRAY['Strength', 'Power'], NULL, NULL),
    ('竹', 'たけ', 118, 6, ARRAY['Bambu'], ARRAY['Bamboo'], NULL, NULL),
    ('禾', 'のぎへん', 115, 5, ARRAY['Cereal'], ARRAY['Grain'], NULL, NULL),
    ('衣', 'ころも', 145, 6, ARRAY['Roupa'], ARRAY['Clothing'], 'Forma tradicional. Também aparece como 衤.', 'Traditional form. Also appears as 衤.'),
    ('广', 'まだれ', 53, 3, ARRAY['Abrigo', 'Construção'], ARRAY['Shelter', 'Building'], NULL, NULL),
    ('阜', 'こざと', 170, 8, ARRAY['Colina'], ARRAY['Hill'], 'Forma tradicional. Aparece como 阝 à esquerda.', 'Traditional form. Appears as 阝 on the left.'),
    ('食', 'しょく', 184, 9, ARRAY['Comida', 'Alimento'], ARRAY['Food', 'Nourishment'], 'Forma tradicional. Também aparece como 飠.', 'Traditional form. Also appears as 飠.'),
    ('月', 'つき', 74, 4, ARRAY['Lua', 'Mês'], ARRAY['Moon', 'Month'], 'Não confundir com a forma modificada de 肉.', 'Do not confuse with the modified form of 肉.'),
    ('山', 'やま', 46, 3, ARRAY['Montanha'], ARRAY['Mountain'], NULL, NULL),
    ('田', 'た', 102, 5, ARRAY['Campo de arroz'], ARRAY['Rice field'], NULL, NULL),
    ('目', 'め', 109, 5, ARRAY['Olho'], ARRAY['Eye'], NULL, NULL),
    ('足', 'あし', 157, 7, ARRAY['Pé', 'Perna'], ARRAY['Foot', 'Leg'], NULL, NULL),
    ('車', 'くるま', 159, 7, ARRAY['Veículo', 'Carro'], ARRAY['Vehicle', 'Car'], NULL, NULL),
    ('貝', 'かい', 154, 7, ARRAY['Concha'], ARRAY['Shell'], NULL, NULL),
    ('雨', 'あめ', 173, 8, ARRAY['Chuva'], ARRAY['Rain'], NULL, NULL),
    ('石', 'いし', 112, 5, ARRAY['Pedra'], ARRAY['Stone'], NULL, NULL),
    ('犬', 'いぬ', 94, 4, ARRAY['Cachorro'], ARRAY['Dog'], 'Forma tradicional. Também aparece como 犭.', 'Traditional form. Also appears as 犭.'),
    ('子', 'こ', 39, 3, ARRAY['Criança'], ARRAY['Child'], NULL, NULL),
    ('大', 'だい', 37, 3, ARRAY['Grande'], ARRAY['Big', 'Large'], NULL, NULL),
    ('小', 'しょう', 42, 3, ARRAY['Pequeno'], ARRAY['Small'], NULL, NULL),
    ('門', 'もん', 169, 8, ARRAY['Portão'], ARRAY['Gate'], NULL, NULL),
    ('耳', 'みみ', 128, 6, ARRAY['Orelha'], ARRAY['Ear'], NULL, NULL),
    ('馬', 'うま', 187, 10, ARRAY['Cavalo'], ARRAY['Horse'], NULL, NULL),
    ('魚', 'うお', 195, 11, ARRAY['Peixe'], ARRAY['Fish'], NULL, NULL),
    ('鳥', 'とり', 196, 11, ARRAY['Pássaro'], ARRAY['Bird'], NULL, NULL),
    ('米', 'こめ', 119, 6, ARRAY['Arroz'], ARRAY['Rice'], NULL, NULL),
    ('川', 'かわ', 47, 3, ARRAY['Rio'], ARRAY['River'], 'Forma comum da classificação tradicional 巛.', 'Common form of the traditional radical 巛.'),
    ('疒', 'やまいだれ', 104, 5, ARRAY['Doença'], ARRAY['Illness'], NULL, NULL),
    ('示', 'しめす', 113, 5, ARRAY['Altar'], ARRAY['Altar'], 'Forma tradicional. Também aparece como 礻.', 'Traditional form. Also appears as 礻.'),
    ('攴', 'ぼくづくり', 66, 4, ARRAY['Golpear'], ARRAY['Strike'], 'Forma tradicional. Também aparece como 攵.', 'Traditional form. Also appears as 攵.'),
    ('頁', 'おおがい', 181, 9, ARRAY['Cabeça'], ARRAY['Head'], NULL, NULL),
    ('邑', 'むら', 163, 7, ARRAY['Cidade', 'Povoado'], ARRAY['City', 'Settlement'], 'Forma tradicional. Aparece como 阝 à direita.', 'Traditional form. Appears as 阝 on the right.'),

    -- Common modified forms
    ('亻', 'にんべん', 9, 2, ARRAY['Pessoa'], ARRAY['Person'], 'Forma de 人 à esquerda, como em 休 e 体.', 'Left-side form of 人, as in 休 and 体.'),
    ('𠆢', 'ひとやね', 9, 2, ARRAY['Pessoa'], ARRAY['Person'], 'Forma de 人 no topo, como em 今 e 会.', 'Top form of 人, as in 今 and 会.'),
    ('氵', 'さんずい', 85, 3, ARRAY['Água'], ARRAY['Water'], 'Forma de 水 à esquerda, como em 海 e 池.', 'Left-side form of 水, as in 海 and 池.'),
    ('氺', 'したみず', 85, 5, ARRAY['Água'], ARRAY['Water'], 'Forma de 水 na parte inferior, como em 泰.', 'Bottom form of 水, as in 泰.'),
    ('扌', 'てへん', 64, 3, ARRAY['Mão'], ARRAY['Hand'], 'Forma de 手 à esquerda, como em 持 e 打.', 'Left-side form of 手, as in 持 and 打.'),
    ('忄', 'りっしんべん', 61, 3, ARRAY['Coração', 'Mente'], ARRAY['Heart', 'Mind'], 'Forma de 心 à esquerda, como em 情 e 忙.', 'Left-side form of 心, as in 情 and 忙.'),
    ('灬', 'れっか', 86, 4, ARRAY['Fogo'], ARRAY['Fire'], 'Forma de 火 na parte inferior, como em 熱 e 煮.', 'Bottom form of 火, as in 熱 and 煮.'),
    ('刂', 'りっとう', 18, 2, ARRAY['Faca', 'Espada'], ARRAY['Knife', 'Sword'], 'Forma de 刀 à direita, como em 別 e 利.', 'Right-side form of 刀, as in 別 and 利.'),
    ('艹', 'くさかんむり', 140, 3, ARRAY['Grama', 'Vegetação'], ARRAY['Grass', 'Vegetation'], 'Forma de 艸 no topo, como em 花 e 草.', 'Top form of 艸, as in 花 and 草.'),
    ('辶', 'しんにょう', 162, 3, ARRAY['Deslocamento', 'Avançar'], ARRAY['Movement', 'Advance'], 'Forma de 辵, como em 道 e 近. A quantidade de traços pode variar conforme a forma gráfica.', 'Form of 辵, as in 道 and 近. Stroke count may vary depending on the written form.'),
    ('犭', 'けものへん', 94, 3, ARRAY['Animal', 'Fera'], ARRAY['Animal', 'Beast'], 'Forma de 犬 à esquerda, como em 猫 e 独.', 'Left-side form of 犬, as in 猫 and 独.'),
    ('衤', 'ころもへん', 145, 5, ARRAY['Roupa'], ARRAY['Clothing'], 'Forma de 衣 à esquerda, como em 補 e 裸.', 'Left-side form of 衣, as in 補 and 裸.'),
    ('礻', 'しめすへん', 113, 4, ARRAY['Altar'], ARRAY['Altar'], 'Forma de 示 à esquerda, como em 神 e 社.', 'Left-side form of 示, as in 神 and 社.'),
    ('攵', 'のぶん', 66, 4, ARRAY['Golpear'], ARRAY['Strike'], 'Forma de 攴 à direita, como em 教 e 数.', 'Right-side form of 攴, as in 教 and 数.'),
    ('阝', 'こざとへん', 170, 3, ARRAY['Colina'], ARRAY['Hill'], 'Forma de 阜 à esquerda, como em 院 e 階. Não confundir com 阝 à direita.', 'Left-side form of 阜, as in 院 and 階. Do not confuse with the right-side form.'),
    ('阝', 'おおざと', 163, 3, ARRAY['Cidade', 'Povoado'], ARRAY['City', 'Settlement'], 'Forma de 邑 à direita, como em 都 e 部. Não confundir com 阝 à esquerda.', 'Right-side form of 邑, as in 都 and 部. Do not confuse with the left-side form.'),
    ('飠', 'しょくへん', 184, 8, ARRAY['Comida', 'Alimento'], ARRAY['Food', 'Nourishment'], 'Forma de 食 à esquerda, como em 飲 e 飯.', 'Left-side form of 食, as in 飲 and 飯.'),
    ('月', 'にくづき', 130, 4, ARRAY['Carne', 'Corpo'], ARRAY['Flesh', 'Body'], 'Forma de 肉 encontrada em kanjis como 肝 e 肺. Não confundir com o radical de lua.', 'Form of 肉 found in kanji such as 肝 and 肺. Do not confuse with the moon radical.');

DO $$
DECLARE
    radical_record RECORD;
    current_content_id INTEGER;
    japanese_id INTEGER;
    portuguese_id INTEGER;
    english_id INTEGER;
    radical_type_id INTEGER;
BEGIN
    SELECT id INTO STRICT japanese_id FROM languages WHERE code = 'ja';
    SELECT id INTO STRICT portuguese_id FROM languages WHERE code = 'pt-BR';
    SELECT id INTO STRICT english_id FROM languages WHERE code = 'en';
    SELECT id INTO STRICT radical_type_id FROM content_types WHERE code = 'radical';

    FOR radical_record IN SELECT * FROM seed_radicals LOOP
        current_content_id := (
            SELECT ci.id
            FROM content_items AS ci
            INNER JOIN radicals AS r ON r.content_id = ci.id
            WHERE ci.language_id = japanese_id
                AND ci.content_type_id = radical_type_id
                AND ci.text = radical_record.character
                AND r.kangxi_number = radical_record.kangxi_number
        );

        IF current_content_id IS NULL THEN
            INSERT INTO content_items (language_id, content_type_id, text)
            VALUES (japanese_id, radical_type_id, radical_record.character)
            RETURNING id INTO current_content_id;
        END IF;

        INSERT INTO radicals (
            content_id, name, kangxi_number, stroke_count, notes_pt, notes_en
        )
        VALUES (
            current_content_id,
            radical_record.name,
            radical_record.kangxi_number,
            radical_record.stroke_count,
            radical_record.notes_pt,
            radical_record.notes_en
        )
        ON CONFLICT (content_id) DO UPDATE SET
            name = EXCLUDED.name,
            kangxi_number = EXCLUDED.kangxi_number,
            stroke_count = EXCLUDED.stroke_count,
            notes_pt = EXCLUDED.notes_pt,
            notes_en = EXCLUDED.notes_en;

        INSERT INTO content_meanings (content_id, language_id, meaning, sort_order)
        SELECT
            current_content_id,
            portuguese_id,
            m.meaning,
            m.position::INTEGER
        FROM unnest(radical_record.meanings_pt)
            WITH ORDINALITY AS m(meaning, position)
        ON CONFLICT (content_id, language_id, meaning) DO NOTHING;

        INSERT INTO content_meanings (content_id, language_id, meaning, sort_order)
        SELECT
            current_content_id,
            english_id,
            m.meaning,
            m.position::INTEGER
        FROM unnest(radical_record.meanings_en)
            WITH ORDINALITY AS m(meaning, position)
        ON CONFLICT (content_id, language_id, meaning) DO NOTHING;
    END LOOP;
END;
$$;