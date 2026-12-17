import { apiRequest } from "../../services/api.js";
import { getToken } from "../../services/session.js";
import { mapApiDeck, type ApiDeck, type FlashcardDeck } from "./deckCatalog.js";

const personalDecks = new Map<number, FlashcardDeck>();

export async function loadPersonalDecks(): Promise<void> {
    const token = getToken();
    if (!token) return;

    const decks = await apiRequest<ApiDeck[]>("/users/me/decks");

    if (getToken() !== token) return;

    personalDecks.clear();

    decks.forEach(deck => {
        personalDecks.set(deck.id, mapApiDeck(deck));
    });
}

export function clearPersonalDecks(): void {
    personalDecks.clear();
}

export function hasPersonalDeck(deckId: number): boolean {
    return personalDecks.has(deckId);
}

export async function addPersonalDeck(deck: FlashcardDeck): Promise<boolean> {
    const token = getToken();

    if (!token || personalDecks.has(deck.id)) return false;

    await apiRequest<{ deck_id: number }>(`/users/me/decks/${deck.id}`, {
        method: "POST"
    });

    if (getToken() !== token) return false;

    personalDecks.set(deck.id, deck);
    return true;
}

export async function removePersonalDeck(deckId: number): Promise<boolean> {
    const token = getToken();

    if (!token || !personalDecks.has(deckId)) return false;

    await apiRequest<void>(`/users/me/decks/${deckId}`, {
        method: "DELETE"
    });

    if (getToken() !== token) return false;

    return personalDecks.delete(deckId);
}

export function getPersonalDecks(): FlashcardDeck[] {
    return Array.from(personalDecks.values());
}