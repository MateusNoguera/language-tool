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
    ('人', 'ひと', 9, 2, ARRAY['Pessoa'], ARRAY['Person'],
        'Em 休 (descansar), 人 fica à esquerda como 亻. No alto de 今 (agora), assume a forma 𠆢.',
        'In 休 (rest), 人 appears on the left as 亻. At the top of 今 (now), it takes the form 𠆢.'),
    ('口', 'くち', 30, 3, ARRAY['Boca'], ARRAY['Mouth'],
        'Em 味 (sabor) e 呼 (chamar), 口 fica à esquerda. Compare com 囗, a moldura em volta de 玉 em 国 (país).',
        'In 味 (taste) and 呼 (call), 口 sits on the left. Compare it with 囗, the frame around 玉 in 国 (country).'),
    ('水', 'みず', 85, 4, ARRAY['Água'], ARRAY['Water'],
        'Procure a água em 海 (mar) e 河 (rio). Os três traços à esquerda são 氵, uma forma de 水.',
        'Look for water in 海 (sea) and 河 (river). The three strokes on the left are 氵, a form of 水.'),
    ('木', 'き', 75, 4, ARRAY['Árvore', 'Madeira'], ARRAY['Tree', 'Wood'],
        'Uma árvore é 木. Duas formam 林 (bosque) e três formam 森 (floresta). À esquerda, como em 村 (vila), o radical se chama きへん.',
        'One tree is 木. Two make 林 (grove) and three make 森 (forest). On the left, as in 村 (village), the radical is called きへん.'),
    ('手', 'て', 64, 4, ARRAY['Mão'], ARRAY['Hand'],
        'Em 持 (segurar) e 投 (arremessar), a mão aparece como 扌 à esquerda. Em 拳 (punho), procure 手 na base.',
        'In 持 (hold) and 投 (throw), the hand appears as 扌 on the left. In 拳 (fist), look for 手 at the bottom.'),
    ('心', 'こころ', 61, 4, ARRAY['Coração', 'Mente'], ARRAY['Heart', 'Mind'],
        'Em 思 (pensar), 心 fica na base. Em 怖 (medo), aparece à esquerda como 忄. As duas formas remetem à mente ou às emoções.',
        'In 思 (think), 心 is at the bottom. In 怖 (fear), it appears on the left as 忄. Both forms can point to thoughts or feelings.'),
    ('言', 'ことば', 149, 7, ARRAY['Palavra', 'Fala'], ARRAY['Word', 'Speech'],
        'À esquerda, 言 se chama ごんべん. Procure esse radical em 話 (falar) e 読 (ler).',
        'On the left, 言 is called ごんべん. Look for it in 話 (speak) and 読 (read).'),
    ('糸', 'いと', 120, 6, ARRAY['Fio'], ARRAY['Thread'],
        'À esquerda, chama-se いとへん. Veja o fio em 紙 (papel) e 絹 (seda), dois materiais feitos de fibras.',
        'On the left, it is called いとへん. Look for the thread in 紙 (paper) and 絹 (silk), both made of fibers.'),
    ('日', 'ひ', 72, 4, ARRAY['Sol', 'Dia'], ARRAY['Sun', 'Day'],
        'Como kanji, 日 pode indicar o sol ou um dia. Compare 日が出る (ひがでる, o sol nasce) com 毎日 (まいにち, todos os dias).',
        'As a kanji, 日 can mean the sun or a day. Compare 日が出る (ひがでる, the sun rises) with 毎日 (まいにち, every day).'),
    ('火', 'ひ', 86, 4, ARRAY['Fogo'], ARRAY['Fire'],
        'Em 焼 (assar), 火 fica à esquerda. Em 熱 (calor) e 煮 (cozinhar em líquido), aparece na base como quatro pontos 灬.',
        'In 焼 (roast), 火 sits on the left. In 熱 (heat) and 煮 (simmer), it appears at the bottom as four dots 灬.'),
    ('土', 'つち', 32, 3, ARRAY['Terra', 'Solo'], ARRAY['Earth', 'Soil'],
        'Em 地 (terra) e 坂 (ladeira), 土 fica à esquerda. Em 土, a linha de baixo é mais longa. Em 士, a de cima é mais longa.',
        'In 地 (ground) and 坂 (slope), 土 is on the left. The lower line is longer in 土, while the upper line is longer in 士.'),
    ('艸', 'くさ', 140, 6, ARRAY['Grama', 'Vegetação'], ARRAY['Grass', 'Vegetation'],
        'Esta é a forma tradicional. Em 花 (flor) e 茶 (chá), a vegetação aparece no alto como 艹, chamado くさかんむり.',
        'This is the traditional form. In 花 (flower) and 茶 (tea), the plant radical appears at the top as 艹, called くさかんむり.'),
    ('辵', 'しんにょう', 162, 7, ARRAY['Deslocamento', 'Avançar'], ARRAY['Movement', 'Advance'],
        'Esta é a forma tradicional. Em 道 (caminho) e 進 (avançar), procure a forma 辶 à esquerda e na base.',
        'This is the traditional form. In 道 (path) and 進 (advance), look for 辶 along the left and bottom edges.'),
    ('女', 'おんな', 38, 3, ARRAY['Mulher'], ARRAY['Woman'],
        'À esquerda, chama-se おんなへん. Veja 女 em 姉 (irmã mais velha) e 妹 (irmã mais nova).',
        'On the left, it is called おんなへん. Look for 女 in 姉 (older sister) and 妹 (younger sister).'),
    ('金', 'かね', 167, 8, ARRAY['Ouro', 'Metal'], ARRAY['Gold', 'Metal'],
        'O radical se chama かね. À esquerda, como em 鉄 (ferro), chama-se かねへん. Como kanji, lê-se キン em 金属 (きんぞく, metal) e かね em お金 (おかね, dinheiro).',
        'The radical is called かね. On the left, as in 鉄 (iron), it is called かねへん. As a kanji, it is read キン in 金属 (きんぞく, metal) and かね in お金 (おかね, money).'),
    ('宀', 'うかんむり', 40, 3, ARRAY['Telhado'], ARRAY['Roof'],
        'Imagine um telhado sobre o restante do kanji. Veja o que ele cobre em 家 (casa) e 室 (sala).',
        'Picture a roof over the rest of the kanji. See what it covers in 家 (house) and 室 (room).'),
    ('肉', 'にく', 130, 6, ARRAY['Carne'], ARRAY['Flesh', 'Meat'],
        'Em 肉 (にく, carne), a forma é completa. Em 肌 (pele) e 腕 (braço), o mesmo radical se parece com 月 e se chama にくづき.',
        '肉 (にく, meat) shows the full form. In 肌 (skin) and 腕 (arm), the same radical looks like 月 and is called にくづき.'),
    ('刀', 'かたな', 18, 2, ARRAY['Faca', 'Espada'], ARRAY['Knife', 'Sword'],
        'Procure 刀 na base de 分 (dividir) e à direita de 切 (cortar). Em 別 (separar), a lâmina se reduz a dois traços verticais 刂.',
        'Look for 刀 at the bottom of 分 (divide) and on the right of 切 (cut). In 別 (separate), the blade becomes two vertical strokes 刂.'),
    ('力', 'ちから', 19, 2, ARRAY['Força', 'Poder'], ARRAY['Strength', 'Power'],
        'Procure 力 à direita de 助 (ajudar) e na base de 努 (esforçar-se). O traço inclinado de 力 cruza a linha de cima, ao contrário de 刀.',
        'Look for 力 on the right of 助 (help) and at the bottom of 努 (make an effort). Its slanting stroke crosses the top line, unlike the one in 刀.'),
    ('竹', 'たけ', 118, 6, ARRAY['Bambu'], ARRAY['Bamboo'],
        'No alto de 笛 (flauta) e 箱 (caixa), o bambu se divide em dois grupos de três traços. Essa forma se chama たけかんむり.',
        'At the top of 笛 (flute) and 箱 (box), bamboo splits into two groups of three strokes. This form is called たけかんむり.'),
    ('禾', 'のぎ', 115, 5, ARRAY['Cereal'], ARRAY['Grain'],
        'Compare 禾 com 木. Há um traço inclinado a mais no alto. À esquerda, como em 稲 (arroz no campo) e 種 (semente), chama-se のぎへん.',
        'Compare 禾 with 木. There is an extra slanting stroke at the top. On the left, as in 稲 (rice plant) and 種 (seed), it is called のぎへん.'),
    ('衣', 'ころも', 145, 6, ARRAY['Roupa'], ARRAY['Clothing'],
        'Veja 衣 na base de 袋 (saco). À esquerda, como em 袖 (manga de roupa), a forma é 衤, chamada ころもへん.',
        'Look for 衣 at the bottom of 袋 (bag). On the left, as in 袖 (sleeve), it takes the form 衤, called ころもへん.'),
    ('广', 'まだれ', 53, 3, ARRAY['Abrigo', 'Construção'], ARRAY['Shelter', 'Building'],
        'O traço comprido desce à esquerda, como uma parede sob o teto. Compare 店 (loja) e 庭 (jardim) com o telhado 宀 de 家 (casa).',
        'The long stroke runs down the left like a wall under a roof. Compare 店 (shop) and 庭 (garden) with the roof 宀 in 家 (house).'),
    ('阜', 'こざと', 170, 8, ARRAY['Colina'], ARRAY['Hill'],
        'Em 阪 (ladeira) e 階 (andar de um prédio), 阜 vira 阝 à esquerda. À direita, como em 都, o mesmo desenho vem de 邑.',
        'In 阪 (slope) and 階 (floor of a building), 阜 becomes 阝 on the left. On the right, as in 都, the same shape comes from 邑.'),
    ('食', 'しょく', 184, 9, ARRAY['Comida', 'Alimento'], ARRAY['Food', 'Nourishment'],
        'Como kanji, 食 se lê ショク em 食事 (しょくじ, refeição) e た em 食べる (たべる, comer). À esquerda de 飯, a forma é 飠.',
        'As a kanji, 食 is read ショク in 食事 (しょくじ, meal) and た in 食べる (たべる, eat). On the left of 飯, its form is 飠.'),
    ('月', 'つき', 74, 4, ARRAY['Lua', 'Mês'], ARRAY['Moon', 'Month'],
        'Aqui, 月 é a lua (つき). Como kanji, também indica mês, como em 一月 (いちがつ, janeiro). Em 腕 (braço), a forma parecida vem de 肉.',
        'Here 月 is the moon (つき). As a kanji, it also means month, as in 一月 (いちがつ, January). In 腕 (arm), the similar shape comes from 肉.'),
    ('山', 'やま', 46, 3, ARRAY['Montanha'], ARRAY['Mountain'],
        'Em 岩 (rocha), 山 fica no alto. Em 峰 (pico), fica à esquerda e se chama やまへん.',
        'In 岩 (rock), 山 is at the top. In 峰 (peak), it sits on the left and is called やまへん.'),
    ('田', 'た', 102, 5, ARRAY['Campo de arroz'], ARRAY['Rice field'],
        'Imagine um arrozal dividido em quatro partes. Procure essa grade em 畑 (campo de cultivo) e 町 (cidade).',
        'Picture a rice field divided into four plots. Look for that grid in 畑 (cultivated field) and 町 (town).'),
    ('目', 'め', 109, 5, ARRAY['Olho'], ARRAY['Eye'],
        'Em 眼 (olho) e 眠 (dormir), 目 fica à esquerda. Conte as duas linhas internas de 目 e compare com a única linha de 日.',
        'In 眼 (eye) and 眠 (sleep), 目 sits on the left. Count the two inner lines of 目 and compare them with the single line in 日.'),
    ('足', 'あし', 157, 7, ARRAY['Pé', 'Perna'], ARRAY['Foot', 'Leg'],
        'À esquerda, a parte inferior de 足 muda de forma. Procure o pé em 跳 (saltar) e 踊 (dançar). O radical se chama あしへん nessa posição.',
        'On the left, the bottom of 足 changes shape. Look for the foot in 跳 (jump) and 踊 (dance). In this position the radical is called あしへん.'),
    ('車', 'くるま', 159, 7, ARRAY['Veículo', 'Carro'], ARRAY['Vehicle', 'Car'],
        'À esquerda, o radical se chama くるまへん. Em 自転車 (じてんしゃ, bicicleta), procure 車 duas vezes, dentro de 転 e no final da palavra.',
        'On the left, the radical is called くるまへん. Find 車 twice in 自転車 (じてんしゃ, bicycle), inside 転 and at the end of the word.'),
    ('貝', 'かい', 154, 7, ARRAY['Concha'], ARRAY['Shell'],
        'A concha aparece em kanjis ligados a dinheiro e comércio. Procure 貝 na base de 買 (comprar) e à esquerda de 財 (riqueza).',
        'The shell appears in kanji related to money and trade. Look for 貝 at the bottom of 買 (buy) and on the left of 財 (wealth).'),
    ('雨', 'あめ', 173, 8, ARRAY['Chuva'], ARRAY['Rain'],
        'No alto de 雪 (neve), 雲 (nuvem) e 雷 (trovão), 雨 fica mais baixo e largo. Essa forma se chama あめかんむり.',
        'At the top of 雪 (snow), 雲 (cloud) and 雷 (thunder), 雨 becomes shorter and wider. This form is called あめかんむり.'),
    ('石', 'いし', 112, 5, ARRAY['Pedra'], ARRAY['Stone'],
        'Procure 石 à esquerda de 砂 (areia) e 砕 (quebrar em pedaços). Nessa posição, chama-se いしへん.',
        'Look for 石 on the left of 砂 (sand) and 砕 (break into pieces). In this position it is called いしへん.'),
    ('犬', 'いぬ', 94, 4, ARRAY['Cachorro'], ARRAY['Dog'],
        'O ponto no alto à direita distingue 犬 de 大. Em 猫 (gato) e 狼 (lobo), 犬 aparece à esquerda como 犭.',
        'The dot at the upper right distinguishes 犬 from 大. In 猫 (cat) and 狼 (wolf), 犬 appears on the left as 犭.'),
    ('子', 'こ', 39, 3, ARRAY['Criança'], ARRAY['Child'],
        'Em 孫 (neto), 子 fica à esquerda. Em 字 (caractere) e 学 (estudar), procure 子 na base.',
        'In 孫 (grandchild), 子 is on the left. In 字 (character) and 学 (study), look for 子 at the bottom.'),
    ('大', 'だい', 37, 3, ARRAY['Grande'], ARRAY['Big', 'Large'],
        'O nome do radical é だい. Como kanji, 大 se lê ダイ em 大学 (だいがく, universidade) e おお em 大きい (おおきい, grande).',
        'The radical is called だい. As a kanji, 大 is read ダイ in 大学 (だいがく, university) and おお in 大きい (おおきい, big).'),
    ('小', 'しょう', 42, 3, ARRAY['Pequeno'], ARRAY['Small'],
        'O nome do radical é しょう. Como kanji, 小 se lê ショウ em 小学校 (しょうがっこう, escola primária) e ちい em 小さい (ちいさい, pequeno).',
        'The radical is called しょう. As a kanji, 小 is read ショウ in 小学校 (しょうがっこう, elementary school) and ちい in 小さい (ちいさい, small).'),
    ('門', 'もん', 169, 8, ARRAY['Portão'], ARRAY['Gate'],
        'Quando envolve outro elemento, chama-se もんがまえ. Compare 間 (intervalo), com 日 dentro, e 聞 (ouvir), com 耳 dentro.',
        'When it surrounds another element, it is called もんがまえ. Compare 間 (interval), with 日 inside, and 聞 (hear), with 耳 inside.'),
    ('耳', 'みみ', 128, 6, ARRAY['Orelha'], ARRAY['Ear'],
        'Procure a orelha dentro de 聞 (ouvir) e à esquerda de 聴 (escutar com atenção).',
        'Look for the ear inside 聞 (hear) and on the left of 聴 (listen closely).'),
    ('馬', 'うま', 187, 10, ARRAY['Cavalo'], ARRAY['Horse'],
        'Em 駅 (estação) e 騎 (montar a cavalo), 馬 fica à esquerda. Os quatro pontos na base fazem parte do cavalo.',
        'In 駅 (station) and 騎 (ride a horse), 馬 is on the left. The four dots at the bottom are part of the horse.'),
    ('魚', 'うお', 195, 11, ARRAY['Peixe'], ARRAY['Fish'],
        'O nome do radical é うお. No dia a dia, peixe costuma ser さかな. Procure 魚 à esquerda de 鮭 (salmão) e 鯖 (cavala).',
        'The radical is called うお. The everyday word for fish is usually さかな. Look for 魚 on the left of 鮭 (salmon) and 鯖 (mackerel).'),
    ('鳥', 'とり', 196, 11, ARRAY['Pássaro'], ARRAY['Bird'],
        'Procure 鳥 à direita de 鳴 (emitir som) e 鳩 (pombo). Compare 鳥 com 烏 (corvo), que tem um traço a menos no alto.',
        'Look for 鳥 on the right of 鳴 (make a sound) and 鳩 (pigeon). Compare 鳥 with 烏 (crow), which has one fewer stroke near the top.'),
    ('米', 'こめ', 119, 6, ARRAY['Arroz'], ARRAY['Rice'],
        '米 (こめ) é o arroz em grão. Veja 米 em 粒 (grão) e 粉 (pó ou farinha). Para o arroz cozido, é comum dizer ご飯 (ごはん).',
        '米 (こめ) means uncooked rice. Look for 米 in 粒 (grain) and 粉 (powder or flour). Cooked rice is commonly called ご飯 (ごはん).'),
    ('川', 'かわ', 47, 3, ARRAY['Rio'], ARRAY['River'],
        'Compare os três traços de 川 (rio) com as três linhas dobradas de 巛 em 巡 (percorrer). As duas formas pertencem à mesma família de radicais.',
        'Compare the three strokes of 川 (river) with the three bent lines of 巛 in 巡 (go around). Both forms belong to the same radical family.'),
    ('疒', 'やまいだれ', 104, 5, ARRAY['Doença'], ARRAY['Illness'],
        'Procure o teto e os dois traços curtos à esquerda em 病 (doença) e 痛 (dor). Esses dois traços ajudam a distinguir 疒 de 广.',
        'Look for the roof and two short marks on the left in 病 (illness) and 痛 (pain). Those two marks help distinguish 疒 from 广.'),
    ('示', 'しめす', 113, 5, ARRAY['Altar'], ARRAY['Altar'],
        'Em 祭 (festival), 示 fica na base. Em 神 (divindade) e 社 (santuário), aparece à esquerda como 礻.',
        'In 祭 (festival), 示 sits at the bottom. In 神 (deity) and 社 (shrine), it appears on the left as 礻.'),
    ('攴', 'ぼくづくり', 66, 4, ARRAY['Golpear'], ARRAY['Strike'],
        'A forma 攵 é mais fácil de encontrar. Procure seus quatro traços à direita em 教 (ensinar) e 改 (mudar).',
        'The form 攵 is easier to spot. Look for its four strokes on the right in 教 (teach) and 改 (change).'),
    ('頁', 'おおがい', 181, 9, ARRAY['Cabeça'], ARRAY['Head'],
        'Este radical remete à cabeça. Procure 頁 à direita de 頭 (cabeça) e 顔 (rosto). Compare com 貝, que tem dois traços a menos.',
        'This radical refers to the head. Look for 頁 on the right of 頭 (head) and 顔 (face). Compare it with 貝, which has two fewer strokes.'),
    ('邑', 'むら', 163, 7, ARRAY['Cidade', 'Povoado'], ARRAY['City', 'Settlement'],
        'Em 都 (capital) e 郡 (distrito), 邑 aparece como 阝 à direita. À esquerda, como em 院, o mesmo desenho vem de 阜.',
        'In 都 (capital) and 郡 (district), 邑 appears as 阝 on the right. On the left, as in 院, the same shape comes from 阜.'),

    -- Common modified forms
    ('亻', 'にんべん', 9, 2, ARRAY['Pessoa'], ARRAY['Person'],
        'É a forma de 人 à esquerda. Em 休 (descansar), imagine uma pessoa 亻 ao lado de uma árvore 木.',
        'This is the left-side form of 人. In 休 (rest), picture a person 亻 beside a tree 木.'),
    ('𠆢', 'ひとやね', 9, 2, ARRAY['Pessoa'], ARRAY['Person'],
        'É a forma de 人 no alto. Procure dois traços que se encontram como um telhado em 今 (agora) e 会 (encontro).',
        'This is the top form of 人. Look for two strokes that meet like a roof in 今 (now) and 会 (meeting).'),
    ('氵', 'さんずい', 85, 3, ARRAY['Água'], ARRAY['Water'],
        'São os três traços de 水 à esquerda. Compare 海 (mar) e 池 (lagoa) com 冷 (frio), que tem só dois traços à esquerda 冫.',
        'These are the three strokes of 水 on the left. Compare 海 (sea) and 池 (pond) with 冷 (cold), which has just two strokes on the left 冫.'),
    ('氺', 'したみず', 85, 5, ARRAY['Água'], ARRAY['Water'],
        'É uma forma de 水 na base de 泰 (tranquilo). Observe o traço central com dois traços curtos de cada lado.',
        'This is a form of 水 at the bottom of 泰 (peaceful). Look for the central stroke with two short strokes on each side.'),
    ('扌', 'てへん', 64, 3, ARRAY['Mão'], ARRAY['Hand'],
        'É a forma de 手 à esquerda. Em 打 (bater) e 拾 (apanhar do chão), a mão dá uma pista sobre a ação.',
        'This is the left-side form of 手. In 打 (hit) and 拾 (pick up), the hand gives you a clue about the action.'),
    ('忄', 'りっしんべん', 61, 3, ARRAY['Coração', 'Mente'], ARRAY['Heart', 'Mind'],
        'É a forma de 心 à esquerda. Procure os três traços em 情 (sentimento) e 怖 (medo).',
        'This is the left-side form of 心. Look for the three strokes in 情 (feeling) and 怖 (fear).'),
    ('灬', 'れっか', 86, 4, ARRAY['Fogo'], ARRAY['Fire'],
        'Em 熱 (calor) e 煮 (cozinhar em líquido), os quatro pontos representam 火. Também se chamam れんが. Em 馬 (cavalo), os pontos fazem parte de 馬.',
        'In 熱 (heat) and 煮 (simmer), the four dots represent 火. Another name is れんが. In 馬 (horse), the dots are part of 馬 itself.'),
    ('刂', 'りっとう', 18, 2, ARRAY['Faca', 'Espada'], ARRAY['Knife', 'Sword'],
        'É a forma de 刀 à direita. Compare os dois traços verticais de 別 (separar) e 利 (benefício) com a lâmina curva de 切 (cortar).',
        'This is the right-side form of 刀. Compare the two vertical strokes in 別 (separate) and 利 (benefit) with the curved blade in 切 (cut).'),
    ('艹', 'くさかんむり', 140, 3, ARRAY['Grama', 'Vegetação'], ARRAY['Grass', 'Vegetation'],
        'É a forma de 艸 no alto. Procure esse radical em 花 (flor), 草 (grama) e 茶 (chá).',
        'This is the top form of 艸. Look for it in 花 (flower), 草 (grass) and 茶 (tea).'),
    ('辶', 'しんにょう', 162, 3, ARRAY['Deslocamento', 'Avançar'], ARRAY['Movement', 'Advance'],
        'É a forma de 辵 que começa à esquerda e passa por baixo em 近 (perto) e 道 (caminho). Você também pode ouvir o nome しんにゅう.',
        'This form of 辵 starts on the left and runs underneath the rest of 近 (near) and 道 (path). You may also hear the name しんにゅう.'),
    ('犭', 'けものへん', 94, 3, ARRAY['Animal', 'Fera'], ARRAY['Animal', 'Beast'],
        'É a forma de 犬 à esquerda. Além de cães, pode indicar outros animais, como 猫 (gato) e 猿 (macaco).',
        'This is the left-side form of 犬. It can also point to other animals, as in 猫 (cat) and 猿 (monkey).'),
    ('衤', 'ころもへん', 145, 5, ARRAY['Roupa'], ARRAY['Clothing'],
        'É a forma de 衣 à esquerda em 袖 (manga de roupa) e 裸 (nu). Conte cinco traços em 衤 e quatro em 礻, como em 神.',
        'This is the left-side form of 衣 in 袖 (sleeve) and 裸 (naked). Count five strokes in 衤 and four in 礻, as in 神.'),
    ('礻', 'しめすへん', 113, 4, ARRAY['Altar'], ARRAY['Altar'],
        'É a forma de 示 à esquerda de 神 (divindade) e 祝 (celebrar). Também se chama ねへん. Tem um traço a menos que 衤.',
        'This is the left-side form of 示 in 神 (deity) and 祝 (celebrate). It is also called ねへん. It has one fewer stroke than 衤.'),
    ('攵', 'のぶん', 66, 4, ARRAY['Golpear'], ARRAY['Strike'],
        'É uma forma de 攴 à direita de 教 (ensinar) e 数 (número). Além de のぶん, você pode ouvir ぼくづくり.',
        'This form of 攴 appears on the right of 教 (teach) and 数 (number). You may hear it called either のぶん or ぼくづくり.'),
    ('阝', 'こざとへん', 170, 3, ARRAY['Colina'], ARRAY['Hill'],
        'À esquerda, como em 院 e 階, vem de 阜 e se chama こざとへん. À direita, como em 都, vem de 邑 e se chama おおざと.',
        'On the left, as in 院 and 階, it comes from 阜 and is called こざとへん. On the right, as in 都, it comes from 邑 and is called おおざと.'),
    ('阝', 'おおざと', 163, 3, ARRAY['Cidade', 'Povoado'], ARRAY['City', 'Settlement'],
        'À direita, como em 都 e 部, vem de 邑 e se chama おおざと. À esquerda, como em 院, vem de 阜 e se chama こざとへん.',
        'On the right, as in 都 and 部, it comes from 邑 and is called おおざと. On the left, as in 院, it comes from 阜 and is called こざとへん.'),
    ('飠', 'しょくへん', 184, 8, ARRAY['Comida', 'Alimento'], ARRAY['Food', 'Nourishment'],
        'É a forma de 食 à esquerda em 飲 (beber) e 飯 (arroz cozido). Compare com o 食 inteiro em 食べる (たべる, comer).',
        'This is the left-side form of 食 in 飲 (drink) and 飯 (cooked rice). Compare it with the full 食 in 食べる (たべる, eat).'),
    ('月', 'にくづき', 130, 4, ARRAY['Carne', 'Corpo'], ARRAY['Flesh', 'Body'],
        'Em 肝 (fígado) e 肺 (pulmão), 月 vem de 肉 e se chama にくづき. A forma é igual à de 月 (つき, lua), mas aqui indica partes do corpo.',
        'In 肝 (liver) and 肺 (lung), 月 comes from 肉 and is called にくづき. It looks just like 月 (つき, moon), but here it points to body parts.');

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