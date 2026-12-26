import { translations, type Language } from "../../translations.js";
import { loadDeckContents, type FlashcardContent, type FlashcardDeck } from "./deckCatalog.js";
import { loadNextFlashcard, submitFlashcardReview, type StudyQueueResult, type StudyRating } from "./studyQueue.js";

interface StudySession {
    deck: FlashcardDeck;
    contents: FlashcardContent[];
    queue: StudyQueueResult | null;
    failed: boolean;
    revealed: boolean;
    reviewStatus: "idle" | "saving" | "saved" | "error";
}

function formatReviewInterval(seconds: number, language: Language): string {
    if (seconds < 60) return `${seconds} s`;

    if (seconds < 3600) {
        const minutes = Math.floor(seconds / 60);
        const rest = seconds % 60;
        return rest ? `${minutes} min ${rest} s` : `${minutes} min`;
    }

    const inDays = seconds >= 86400;
    const value = seconds / (inDays ? 86400 : 3600);
    const formatted = value.toLocaleString(language, { maximumFractionDigits: 1 });
    return `${formatted} ${inDays ? "d" : "h"}`;
}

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
    const nameLabel = document.querySelector<HTMLElement>("#flashcardsStudyNameLabel");
    const notes = document.querySelector<HTMLElement>("#flashcardsStudyNotes");
    const revealButton = document.querySelector<HTMLButtonElement>("#flashcardsRevealButton");
    const backButton = document.querySelector<HTMLButtonElement>("#flashcardsStudyBackButton");

    if (!home || !study || !title || !status || !card || !character || !answer ||
        !reading || !meaning || !nameLabel || !notes || !revealButton || !backButton) return null;

    const reviewButtons = answer.querySelectorAll<HTMLButtonElement>("[data-rating]");
    let activeSession: StudySession | null = null;

    const render = (): void => {
        if (!activeSession) return;

        const language: Language = document.documentElement.lang === "en" ? "en" : "pt-BR";
        const labels = translations[language];
        const { deck, contents, queue, failed, revealed } = activeSession;
        const contentId = queue?.card?.content_id;
        const currentContent = contents.find(content => content.id === contentId);

        title.textContent = deck.name[language];
        const { reviewStatus } = activeSession;

        if (reviewStatus !== "idle") {
            card.hidden = true;
            status.hidden = false;
            if (reviewStatus === "saved") {
                status.textContent = failed
                    ? `${labels.flashcardsReviewSaved} ${labels.flashcardsStudyError}`
                    : labels.flashcardsReviewSaved;
            } else {
                status.textContent = reviewStatus === "saving" ? labels.flashcardsReviewSaving : labels.flashcardsReviewError;
            }
        }

        status.hidden = currentContent !== undefined;
        card.hidden = currentContent === undefined;

        if (!currentContent) {
            if (failed || queue?.card) {
                status.textContent = labels.flashcardsStudyError;
            } else if (!queue) {
                status.textContent = labels.flashcardsPreviewLoading;
            } else if (queue.next_due_at) {
                const nextReview = new Date(queue.next_due_at).toLocaleString(language);
                status.textContent = labels.flashcardsNextReview.replace("{date}", nextReview);
            } else {
                status.textContent = labels.flashcardsStudyEmpty;
            }
            return;
        }

        character.textContent = currentContent.text;
        reading.textContent = currentContent.details?.romaji ?? currentContent.details?.name ?? "";
        reading.lang = currentContent.content_type === "kana" ? "ja-Latn" : "ja";
        meaning.textContent = currentContent.meanings?.[language]?.join(", ") ?? "";
        nameLabel.textContent = currentContent.content_type === "radical" ? labels.flashcardsStudyNameLabel : "";
        notes.textContent = currentContent.details?.notes?.[language]?.trim() ?? "";

        answer.hidden = !revealed;
        revealButton.hidden = revealed;

        if (!revealed) return;

        reviewButtons.forEach(button => {
            const rating = Number(button.dataset.rating);
            const option = queue?.review_options.find(item => item.rating === rating);
            const interval = button.querySelector("small");
            button.disabled = !option;
            button.onclick = option ? () => void submitReview(option.rating) : null;

            if (interval) {
                interval.textContent = option ? formatReviewInterval(option.interval_seconds, language) : "—";
            }
        });
    };

    const submitReview = async (rating: StudyRating): Promise<void> => {
        const session = activeSession;

        if (!session?.revealed || !session.queue?.card || session.reviewStatus !== "idle") return;

        session.reviewStatus = "saving";
        render();

        try {
            await submitFlashcardReview(session.deck.id, session.queue.card.content_id, rating);
        } catch (error) {
            session.reviewStatus = "error";
            console.error("Failed to submit review:", error);
            if (activeSession === session) render();
            return;
        }

        if (activeSession !== session) return;

        session.reviewStatus = "saved";
        session.revealed = false;
        session.queue = null;
        render();

        try {
            const queue = await loadNextFlashcard(session.deck.id);

            if (activeSession !== session) return;

            session.queue = queue;
            session.reviewStatus = "idle";
        } catch (error) {
            session.failed = true;
            console.error("Failed to load next flashcard:", error);
        }

        if (activeSession !== session) return;

        render();
        if (!card.hidden) revealButton.focus();
    };

    const start = async (deck: FlashcardDeck): Promise<void> => {
        const session: StudySession = {
            deck,
            contents: [],
            queue: null,
            failed: false,
            revealed: false,
            reviewStatus: "idle"
        };

        activeSession = session;

        home.hidden = true;
        study.hidden = false;

        render();
        backButton.focus();

        try {
            const [contents, queue] = await Promise.all([
                loadDeckContents(deck.id),
                loadNextFlashcard(deck.id)
            ]);

            if (activeSession !== session) return;

            session.contents = contents;
            session.queue = queue;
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
        if (!activeSession?.queue?.card || card.hidden) return;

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