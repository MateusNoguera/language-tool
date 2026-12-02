import { radicals } from "../../content/radicals.js";

export type FlashcardDeck = {
    id: string;
    language: string;
    name: {
        "pt-BR": string;
        en: string;
    };
    description: {
        "pt-BR": string;
        en: string;
    };
    contentIds: readonly string[];
};

export const deckCatalog: readonly FlashcardDeck[] = [
    {
        id: "radicals-basic",
        language: "ja",
        name: {
            "pt-BR": "Radicais básicos",
            en: "Basic radicals"
        },
        description: {
            "pt-BR": "Aprenda os componentes fundamentais dos kanjis.",
            en: "Learn the fundamental components of kanji."
        },
        contentIds: radicals.map(radical => radical.id)
    }
];