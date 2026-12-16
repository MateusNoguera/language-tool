import { deckCatalog, type FlashcardDeck } from "./deckCatalog.js";

const personalDeckIds = new Set<number>();

export function hasPersonalDeck(deckId: number): boolean {
    return personalDeckIds.has(deckId);
}

export function addPersonalDeck(deckId: number): boolean {
    if (personalDeckIds.has(deckId)) return false;
    if (!deckCatalog.some(deck => deck.id === deckId)) return false;

    personalDeckIds.add(deckId);

    return true;
}

export function removePersonalDeck(deckId: number): boolean {
    return personalDeckIds.delete(deckId);
}

export function getPersonalDecks(): FlashcardDeck[] {
    return deckCatalog.filter(deck => personalDeckIds.has(deck.id));
}