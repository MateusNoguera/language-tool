import { apiRequest } from "../../services/api.js";

export interface ApiDeck {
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

export interface FlashcardContent {
    id: number;
    text: string;
    content_type: string;
    language_code: string;
    sort_order: number;
    details: {
        name?: string;
        romaji?: string;
        notes?: Partial<Record<"pt-BR" | "en", string | null>>;
    } | null;
    meanings: Partial<Record<"pt-BR" | "en", string[]>> | null;
}

export let deckCatalog: readonly FlashcardDeck[] = [];

export function mapApiDeck(deck: ApiDeck): FlashcardDeck {
    return {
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
    };
}

export async function loadDeckCatalog(): Promise<void> {
    const decks = await apiRequest<ApiDeck[]>("/decks");
    deckCatalog = decks.map(mapApiDeck);
}

export async function loadDeckContents(deckId: number): Promise<FlashcardContent[]> {
    return apiRequest<FlashcardContent[]>(`/decks/${deckId}/contents`);
}