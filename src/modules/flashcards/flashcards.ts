import { registerModuleLifecycle } from "../moduleManager.js";

export function initializeFlashcards(): void {
    const addDeckButton = document.querySelector<HTMLButtonElement>("#flashcardsAddDeckButton");
    const catalog = document.querySelector<HTMLDialogElement>("#flashcardsCatalog");
    const catalogCloseButton = document.querySelector<HTMLButtonElement>("#flashcardsCatalogClose");
    const catalogSearch = document.querySelector<HTMLInputElement>("#flashcardsCatalogSearch");

    if (!addDeckButton || !catalog || !catalogCloseButton || !catalogSearch) return;

    function openCatalog(): void {
        if (!catalog || catalog.open) return;

        catalog.showModal();
        catalogSearch?.focus();
    }

    function closeCatalog(): void {
        if (!catalog?.open) return;

        catalog.close();
    }

    addDeckButton.addEventListener("click", openCatalog);
    catalogCloseButton.addEventListener("click", closeCatalog);

    catalog.addEventListener("close", () => {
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
        onDeactivate: closeCatalog
    });
}