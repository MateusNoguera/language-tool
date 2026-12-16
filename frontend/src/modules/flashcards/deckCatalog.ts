import { apiRequest } from "../../services/api.js";

interface ApiDeck {
    id: number;
    name: string;
    description: string | null;
    language_id: number;
    language_code: string;
    total_contents: number;
}

export type FlashcardDeck = {
    id: number;
    language: string;
    name: {
        "pt-BR": string;
        en: string;
    };
    description: {
        "pt-BR": string;
        en: string;
    };
    totalContents: number;
};

export let deckCatalog: readonly FlashcardDeck[] = [];

export async function loadDeckCatalog(): Promise<void> {
    const decks = await apiRequest<ApiDeck[]>("/decks");

    deckCatalog = decks.map(deck => ({
        id: deck.id,
        language: deck.language_code,
        name: {
            "pt-BR": deck.name,
            en: deck.name === "Radicais" ? "Radicals" : deck.name
        },
        description: {
            "pt-BR": deck.description ?? "",
            en: deck.description ?? ""
        },
        totalContents: deck.total_contents
    }));
}