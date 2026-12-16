import { initializePreferences } from "./layout/preferences.js";
import { initializeSidebar } from "./layout/sidebar.js";
import { initializeModules } from "./modules/moduleManager.js";
import { initializeModuleNavigation } from "./layout/moduleNavigation.js";
import { initializeKanjiWriting } from "./modules/kanjiWriting/kanjiWriting.js";
import { initializeFlashcards } from "./modules/flashcards/flashcards.js";
import { initializeAccount } from "./layout/account.js";
import { initializeAccountMenu } from "./layout/accountMenu.js";

const settingsButton = document.querySelector<HTMLButtonElement>("#settingsButton");
const settingsCloseButton = document.querySelector<HTMLButtonElement>("#settingsCloseButton");
const settingsPanel = document.querySelector<HTMLDialogElement>("#settingsPanel");

initializePreferences();

function openSettings(): void {
    if (!settingsPanel || settingsPanel.open) return;

    settingsPanel.showModal();
    settingsButton?.setAttribute("aria-expanded", "true");
    settingsCloseButton?.focus();
}

function closeSettings(): void {
    if (!settingsPanel || !settingsPanel.open) return;

    settingsPanel.close();
}

settingsButton?.addEventListener("click", openSettings);
settingsCloseButton?.addEventListener("click", closeSettings);

settingsPanel?.addEventListener("close", () => {
    settingsButton?.setAttribute("aria-expanded", "false");
    settingsButton?.focus();
});

settingsPanel?.addEventListener("click", (event: MouseEvent) => {
    if (event.target !== settingsPanel) return;

    const rect = settingsPanel.getBoundingClientRect();

    const clickedOutside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

    if (clickedOutside) {
        closeSettings();
    }
});

settingsPanel?.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key !== "Tab" || !settingsPanel.open) return;

    const focusableElements = Array.from(
        settingsPanel.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
    ).filter((element) => element.getClientRects().length > 0 && !element.closest("[inert]"));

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

initializeSidebar();
initializeModules();
initializeModuleNavigation();
initializeFlashcards();
initializeKanjiWriting();
void initializeAccount();
initializeAccountMenu();