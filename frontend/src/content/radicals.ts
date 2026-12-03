export type Radical = {
    id: string;
    character: string;
    name: string;
    meaning: {
        "pt-BR": string;
        en: string;
    };
};

export const radicals: readonly Radical[] = [
    { id: "radical-009", character: "人", name: "ひと", meaning: { "pt-BR": "Pessoa", en: "Person" } },
    { id: "radical-030", character: "口", name: "くち", meaning: { "pt-BR": "Boca", en: "Mouth" } },
    { id: "radical-046", character: "山", name: "やま", meaning: { "pt-BR": "Montanha", en: "Mountain" } },
    { id: "radical-072", character: "日", name: "ひ", meaning: { "pt-BR": "Sol, dia", en: "Sun, day" } },
    { id: "radical-074", character: "月", name: "つき", meaning: { "pt-BR": "Lua, mês", en: "Moon, month" } },
    { id: "radical-075", character: "木", name: "き", meaning: { "pt-BR": "Árvore, madeira", en: "Tree, wood" } },
    { id: "radical-085", character: "水", name: "みず", meaning: { "pt-BR": "Água", en: "Water" } },
    { id: "radical-086", character: "火", name: "ひ", meaning: { "pt-BR": "Fogo", en: "Fire" } },
    { id: "radical-102", character: "田", name: "た", meaning: { "pt-BR": "Campo de arroz", en: "Rice field" } },
    { id: "radical-109", character: "目", name: "め", meaning: { "pt-BR": "Olho", en: "Eye" } }
];