import { registerModuleLifecycle } from "../moduleManager.js";
import { deckCatalog, loadDeckCatalog, loadDeckContents, type FlashcardDeck, type FlashcardContent } from "./deckCatalog.js";
import { translations, type Language } from "../../translations.js";
import { addPersonalDeck, getPersonalDecks, hasPersonalDeck, removePersonalDeck, loadPersonalDecks, clearPersonalDecks } from "./personalDecks.js";
import { getToken } from "../../services/session.js";
import { initializeStudySession } from "./studySession.js";

export function initializeFlashcards(): void {
    const addDeckButton = document.querySelector<HTMLButtonElement>("#flashcardsAddDeckButton");
    const catalog = document.querySelector<HTMLDialogElement>("#flashcardsCatalog");
    const catalogCloseButton = document.querySelector<HTMLButtonElement>("#flashcardsCatalogClose");
    const catalogSearch = document.querySelector<HTMLInputElement>("#flashcardsCatalogSearch");
    const catalogList = document.querySelector<HTMLElement>("#flashcardsCatalogList");
    const catalogContent = document.querySelector<HTMLElement>(".FlashcardsCatalogContent");
    const deckPreview = document.querySelector<HTMLElement>("#flashcardsDeckPreview");
    const deckPreviewContent = document.querySelector<HTMLElement>("#flashcardsDeckPreviewContent");
    const previewBackButton = document.querySelector<HTMLButtonElement>("#flashcardsPreviewBackButton");
    const personalDeckList = document.querySelector<HTMLElement>("#flashcardsDeckList");
    const emptyState = document.querySelector<HTMLElement>("#flashcardsEmptyState");

    if (!addDeckButton || !catalog || !catalogCloseButton || !catalogSearch || !catalogList ||
    !catalogContent || !deckPreview || !deckPreviewContent || !previewBackButton ||
    !personalDeckList || !emptyState) return;

    const studySession = initializeStudySession();

    let isCatalogLoading = false;
    let catalogLoadFailed = false;
    let isPersonalDecksLoading = false;
    let personalDecksLoadFailed = false;
    let isPersonalDeckUpdating = false;

    let activePreview: {
        deck: FlashcardDeck;
        contents: FlashcardContent[] | null;
        failed: boolean;
    } | null = null;

    async function refreshPersonalDecks(): Promise<void> {
        const token = getToken();

        if (!token) {
            clearPersonalDecks();
            isPersonalDecksLoading = false;
            personalDecksLoadFailed = false;
            renderPersonalDecks();
            updateDeckActionButtons();
            return;
        }

        if (isPersonalDecksLoading || isPersonalDeckUpdating) return;

        isPersonalDecksLoading = true;
        personalDecksLoadFailed = false;

        renderPersonalDecks();
        updateDeckActionButtons();

        try {
            await loadPersonalDecks();
        } catch (error) {
            if (getToken() === token) {
                personalDecksLoadFailed = true;
            }

            console.error("Failed to load personal decks:", error);
        } finally {
            if (getToken() === token) {
                isPersonalDecksLoading = false;
                renderPersonalDecks();
                updateDeckActionButtons();
            }
        }
    }

    function renderPersonalDecks(): void {
        if (!personalDeckList || !emptyState) return;

        const language: Language = document.documentElement.lang === "en" ? "en" : "pt-BR";
        const decks = getPersonalDecks();

        personalDeckList.replaceChildren(emptyState);
        emptyState.hidden = decks.length > 0;

        if (!getToken() || isPersonalDecksLoading || personalDecksLoadFailed) {
            emptyState.hidden = true;

            const message = document.createElement("p");
            message.className = "FlashcardsCatalogEmpty";
            message.textContent = !getToken() ? translations[language].flashcardsPersonalDecksLogin
                : isPersonalDecksLoading ? translations[language].flashcardsCatalogLoading
                : translations[language].flashcardsPersonalDecksError;

            personalDeckList.append(message);
            return;
        }

        decks.forEach(deck => {
            const card = document.createElement("article");
            card.className = "FlashcardsPersonalDeck";
            card.dataset.deckId = String(deck.id);

            const title = document.createElement("h3");
            title.textContent = deck.name[language];

            const description = document.createElement("p");
            description.textContent = deck.description[language];

            const count = document.createElement("span");
            count.className = "FlashcardsCatalogDeckCount";
            count.textContent = `${deck.totalContents} ${translations[language].flashcardsCardCount}`;

            const actions = document.createElement("div");
            actions.className = "FlashcardsPersonalDeckActions";

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.className = "FlashcardsRemoveDeckButton";
            removeButton.textContent = translations[language].flashcardsRemoveDeck;

            removeButton.disabled = isPersonalDeckUpdating;

            removeButton.addEventListener("click", async () => {
                if (await runPersonalDeckAction(() => removePersonalDeck(deck.id))) {
                    addDeckButton?.focus();
                }
            });

            const studyButton = document.createElement("button");
            studyButton.type = "button";
            studyButton.className = "FlashcardsAddDeckButton";
            studyButton.textContent = translations[language].flashcardsStudy;
            studyButton.disabled = !studySession;

            studyButton.addEventListener("click", () => {
                void studySession?.start(deck);
            });

            actions.append(removeButton, studyButton);
            card.append(title, description, count, actions);
            personalDeckList.append(card);
        });
    }

    function updateAddDeckButton(button: HTMLButtonElement, deckId: number): void {
        const language: Language = document.documentElement.lang === "en" ? "en" : "pt-BR";
        const labels = translations[language];
        const added = hasPersonalDeck(deckId);

        button.disabled = !getToken() || added || isPersonalDecksLoading ||
            personalDecksLoadFailed || isPersonalDeckUpdating;

        button.textContent = !getToken() ? labels.flashcardsLoginToAdd
            : added ? labels.flashcardsDeckAdded : labels.flashcardsAddDeck;
    }

    function updateDeckActionButtons(): void {
        catalog?.querySelectorAll<HTMLButtonElement>(".FlashcardsAddDeckButton[data-deck-id]").forEach(button => {
            updateAddDeckButton(button, Number(button.dataset.deckId));
        });

        personalDeckList?.querySelectorAll<HTMLButtonElement>(".FlashcardsRemoveDeckButton").forEach(button => {
            button.disabled = isPersonalDeckUpdating;
        });
    }

    async function runPersonalDeckAction(action: () => Promise<boolean>): Promise<boolean> {
        const token = getToken();

        if (!token || isPersonalDeckUpdating || isPersonalDecksLoading || personalDecksLoadFailed) return false;

        isPersonalDeckUpdating = true;
        updateDeckActionButtons();

        let changed = false;

        try {
            changed = await action();
        } catch (error) {
            console.error("Failed to update personal decks:", error);

            if (getToken() === token) {
                const language: Language = document.documentElement.lang === "en" ? "en" : "pt-BR";
                window.alert(translations[language].flashcardsDeckActionError);
            }
        } finally {
            isPersonalDeckUpdating = false;

            if (changed) {
                renderPersonalDecks();
            }

            updateDeckActionButtons();
        }

        return changed;
    }

    function createAddDeckButton(deck: FlashcardDeck): HTMLButtonElement {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "FlashcardsAddDeckButton";
        button.dataset.deckId = String(deck.id);

        button.addEventListener("click", async () => {
            if (!await runPersonalDeckAction(() => addPersonalDeck(deck))) return;

            if (!catalog?.open) return;

            if (deckPreview && !deckPreview.hidden) {
                previewBackButton?.focus();
            } else {
                catalogSearch?.focus();
            }
        });

        updateAddDeckButton(button, deck.id);

        return button;
    }

    function renderDeckPreview(): void {
        if (!deckPreviewContent || !activePreview) return;

        const { deck, contents, failed } = activePreview;
        const language: Language = document.documentElement.lang === "en" ? "en" : "pt-BR";
        const labels = translations[language];

        deckPreviewContent.replaceChildren();

        const title = document.createElement("h3");
        title.textContent = deck.name[language];

        const description = document.createElement("p");
        description.textContent = deck.description[language];

        const count = document.createElement("p");
        count.className = "FlashcardsCatalogDeckCount";
        count.textContent = `${deck.totalContents} ${labels.flashcardsCardCount}`;

        const contentTitle = document.createElement("h4");
        contentTitle.textContent = labels.flashcardsDeckContent;

        deckPreviewContent.append(title, description, count, contentTitle);

        if (failed || !contents || contents.length === 0) {
            const message = document.createElement("p");
            message.className = "FlashcardsCatalogEmpty";
            message.textContent = failed ? labels.flashcardsPreviewError
                : !contents ? labels.flashcardsPreviewLoading : labels.flashcardsPreviewEmpty;

            deckPreviewContent.append(message);
            return;
        }

        const isKana = contents.every(content => content.content_type === "kana");

        const table = document.createElement("table");
        table.className = "FlashcardsPreviewTable";

        const headerRow = table.createTHead().insertRow();
        const headers = isKana
            ? [labels.flashcardsPreviewCharacter, labels.flashcardsPreviewRomaji]
            : [labels.flashcardsRadical, labels.flashcardsRadicalName, labels.flashcardsMeaning];

        headers.forEach(label => {
            const cell = document.createElement("th");
            cell.scope = "col";
            cell.textContent = label;
            headerRow.append(cell);
        });

        const tableBody = table.createTBody();

        contents.forEach(content => {
            const row = tableBody.insertRow();

            const characterCell = row.insertCell();
            characterCell.className = "FlashcardsPreviewCharacter";
            characterCell.lang = content.language_code;
            characterCell.textContent = content.text;

            if (isKana) {
                row.insertCell().textContent = content.details?.romaji ?? "—";
            } else {
                const nameCell = row.insertCell();
                nameCell.lang = content.language_code;
                nameCell.textContent = content.details?.name ?? "—";

                row.insertCell().textContent = content.meanings?.[language]?.join(", ") || "—";
            }
        });

        const tableContainer = document.createElement("div");
        tableContainer.className = "FlashcardsPreviewTableContainer";
        tableContainer.tabIndex = 0;
        tableContainer.setAttribute("role", "region");
        tableContainer.setAttribute("aria-label", labels.flashcardsDeckContent);

        tableContainer.append(table);

        deckPreviewContent.append(tableContainer, createAddDeckButton(deck));
    }

    async function showDeckPreview(deck: FlashcardDeck): Promise<void> {
        if (!catalog || !catalogContent || !deckPreview || !previewBackButton) return;

        const preview = {
            deck,
            contents: null as FlashcardContent[] | null,
            failed: false
        };

        activePreview = preview;

        catalogContent.hidden = true;
        deckPreview.hidden = false;

        renderDeckPreview();
        previewBackButton.focus();

        try {
            preview.contents = await loadDeckContents(deck.id);
        } catch (error) {
            preview.failed = true;
            console.error("Failed to load deck contents:", error);
        }

        if (activePreview === preview && catalog.open) {
            renderDeckPreview();
        }
    }

    function showCatalogList(): void {
        if (!catalogContent || !deckPreview || !catalogSearch) return;

        activePreview = null;

        deckPreview.hidden = true;
        catalogContent.hidden = false;

        catalogSearch.focus();
    }

    function renderCatalog(): void {
        if (!catalogList || !catalogSearch) return;

        const language: Language = document.documentElement.lang === "en" ? "en" : "pt-BR";
        const search = catalogSearch.value.trim().toLowerCase();

        const filteredDecks = deckCatalog.filter(deck =>
            deck.name[language].toLowerCase().includes(search) ||
            deck.description[language].toLowerCase().includes(search)
        );

        if (isCatalogLoading || catalogLoadFailed) {
            catalogList.replaceChildren();

            const message = document.createElement("p");
            message.className = "FlashcardsCatalogEmpty";
            message.textContent = isCatalogLoading
                ? translations[language].flashcardsCatalogLoading
                : translations[language].flashcardsCatalogError;

            catalogList.append(message);
            return;
        }

        catalogList.replaceChildren();

        if (filteredDecks.length === 0) {
            const message = document.createElement("p");
            message.className = "FlashcardsCatalogEmpty";
            message.textContent = translations[language].flashcardsCatalogNoResults;

            catalogList.append(message);
            return;
        }

        filteredDecks.forEach(deck => {
            const card = document.createElement("article");
            card.className = "FlashcardsCatalogDeck";
            card.dataset.deckId = String(deck.id);

            const title = document.createElement("h3");
            title.textContent = deck.name[language];

            const description = document.createElement("p");
            description.textContent = deck.description[language];

            const count = document.createElement("span");
            count.className = "FlashcardsCatalogDeckCount";
            count.textContent = `${deck.totalContents} ${translations[language].flashcardsCardCount}`;

            const actions = document.createElement("div");
            actions.className = "FlashcardsCatalogDeckActions";

            const previewButton = document.createElement("button");
            previewButton.type = "button";
            previewButton.className = "FlashcardsCatalogPreviewButton";
            previewButton.textContent = translations[language].flashcardsPreviewDeck;
            previewButton.addEventListener("click", () => showDeckPreview(deck));

            const addButton = createAddDeckButton(deck);

            actions.append(previewButton, addButton);
            card.append(title, description, count, actions);
            catalogList.append(card);
        });
    }

    async function openCatalog(): Promise<void> {
        if (!catalog || catalog.open || !catalogSearch || !catalogContent || !deckPreview) return;

        catalogSearch.value = "";
        deckPreview.hidden = true;
        catalogContent.hidden = false;

        catalog.showModal();
        catalogSearch.focus();

        if (isCatalogLoading) {
            renderCatalog();
            return;
        }

        isCatalogLoading = true;
        catalogLoadFailed = false;

        renderCatalog();

        try {
            await loadDeckCatalog();
            renderPersonalDecks();
        } catch (error) {
            catalogLoadFailed = true;
            console.error("Failed to load deck catalog:", error);
        } finally {
            isCatalogLoading = false;

            if (catalog.open) {
                renderCatalog();
            }
        }
    }

    function closeCatalog(): void {
        if (!catalog?.open) return;

        catalog.close();
    }

    addDeckButton.addEventListener("click", openCatalog);
    catalogCloseButton.addEventListener("click", closeCatalog);
    catalogSearch.addEventListener("input", renderCatalog);
    previewBackButton.addEventListener("click", showCatalogList);

    catalog.addEventListener("close", () => {
        activePreview = null;
        addDeckButton.focus();
    });

    catalog.addEventListener("click", (event: MouseEvent) => {
        if (event.target !== catalog) return;

        const rect = catalog.getBoundingClientRect();

        const clickedOutside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (clickedOutside) {
            closeCatalog();
        }
    });

    catalog.addEventListener("keydown", (event: KeyboardEvent) => {
        if (event.key !== "Tab" || !catalog.open) return;

        const focusableElements = Array.from(
            catalog.querySelectorAll<HTMLElement>(
                'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
        ).filter(element => element.getClientRects().length > 0 && !element.closest("[inert]"));

        if (focusableElements.length === 0) {
            event.preventDefault();
            return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    });

    registerModuleLifecycle("flashcards", {
        onActivate: () => void refreshPersonalDecks(),
        onDeactivate: () => {
            closeCatalog();
            studySession?.close();
        }
    });

    document.addEventListener("language-tool:account-change", () => {
        if (!getToken()) {
            closeCatalog();
            studySession?.close();
            void refreshPersonalDecks();
        }
    });

    document.addEventListener("language-tool:language-change", () => {
        renderPersonalDecks();

        if (catalog.open) {
            renderCatalog();
            renderDeckPreview();
        }
    });
    
}