import { translations, type Language } from "../../translations.js";
import { loadDeckContents, type FlashcardContent, type FlashcardDeck } from "./deckCatalog.js";

export function initializeStudySession() {
    const home = document.querySelector<HTMLElement>("#flashcardsHome");
    const study = document.querySelector<HTMLElement>("#flashcardsStudy");
    const title = document.querySelector<HTMLElement>("#flashcardsStudyTitle");
    const status = document.querySelector<HTMLElement>("#flashcardsStudyStatus");
    const card = document.querySelector<HTMLElement>("#flashcardsStudyCard");
    const character = document.querySelector<HTMLElement>("#flashcardsStudyCharacter");
    const answer = document.querySelector<HTMLElement>("#flashcardsStudyAnswer");
    const reading = document.querySelector<HTMLElement>("#flashcardsStudyReading");
    const meaning = document.querySelector<HTMLElement>("#flashcardsStudyMeaning");
    const revealButton = document.querySelector<HTMLButtonElement>("#flashcardsRevealButton");
    const backButton = document.querySelector<HTMLButtonElement>("#flashcardsStudyBackButton");

    if (!home || !study || !title || !status || !card || !character || !answer ||
        !reading || !meaning || !revealButton || !backButton) return null;

    let activeSession: {
        deck: FlashcardDeck;
        contents: FlashcardContent[] | null;
        failed: boolean;
        revealed: boolean;
    } | null = null;

    const render = (): void => {
        if (!activeSession) return;

        const language: Language = document.documentElement.lang === "en" ? "en" : "pt-BR";
        const labels = translations[language];
        const { deck, contents, failed, revealed } = activeSession;
        const currentContent = contents?.[0];

        title.textContent = deck.name[language];
        status.hidden = currentContent !== undefined;
        card.hidden = currentContent === undefined;

        if (!currentContent) {
            status.textContent = failed ? labels.flashcardsPreviewError
                : !contents ? labels.flashcardsPreviewLoading : labels.flashcardsPreviewEmpty;
            return;
        }

        character.textContent = currentContent.text;
        reading.textContent = currentContent.details?.romaji ?? currentContent.details?.name ?? "";
        reading.lang = currentContent.content_type === "kana" ? "ja-Latn" : "ja";
        meaning.textContent = currentContent.meanings?.[language]?.join(", ") ?? "";

        answer.hidden = !revealed;
        revealButton.hidden = revealed;
    };

    const start = async (deck: FlashcardDeck): Promise<void> => {
        const session = {
            deck,
            contents: null as FlashcardContent[] | null,
            failed: false,
            revealed: false
        };

        activeSession = session;

        home.hidden = true;
        study.hidden = false;

        render();
        backButton.focus();

        try {
            session.contents = await loadDeckContents(deck.id);
        } catch (error) {
            session.failed = true;
            console.error("Failed to load study session:", error);
        }

        if (activeSession === session) {
            render();
        }
    };

    const close = (): void => {
        activeSession = null;
        study.hidden = true;
        home.hidden = false;
    };

    revealButton.addEventListener("click", () => {
        if (!activeSession?.contents?.length) return;

        activeSession.revealed = true;
        render();
        answer.focus();
    });

    backButton.addEventListener("click", () => {
        close();
        document.querySelector<HTMLButtonElement>("#flashcardsAddDeckButton")?.focus();
    });

    document.addEventListener("language-tool:language-change", render);

    return { start, close };
}