import { translations, type Language, type TranslationKey } from "./translations.js";
import { initializeSidebar } from "./layout/sidebar.js";
import { initializeModules } from "./modules/moduleManager.js";
import { initializeModuleNavigation } from "./layout/moduleNavigation.js";
import { initializeKanjiWriting } from "./modules/kanjiWriting/kanjiWriting.js";
import { initializeFlashcards } from "./modules/flashcards/flashcards.js";

type Theme = "light" | "dark";

const themeButtons = document.querySelectorAll<HTMLButtonElement>(".ThemeOption");
const languageButtons = document.querySelectorAll<HTMLButtonElement>(".LanguageOption");
const settingsButton = document.querySelector<HTMLButtonElement>("#settingsButton");
const settingsCloseButton = document.querySelector<HTMLButtonElement>("#settingsCloseButton");
const settingsPanel = document.querySelector<HTMLDialogElement>("#settingsPanel");

function updateThemeButtons(theme: Theme): void {
    themeButtons.forEach((button) => {
        const isActive = button.dataset.themeValue === theme;

        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

function setTheme(theme: Theme): void {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("preferredTheme", theme);
    updateThemeButtons(theme);
    document.dispatchEvent(new Event("language-tool:theme-change"));
}

function updateLanguageButtons(language: Language): void {
    languageButtons.forEach((button) => {
        const isActive = button.dataset.langValue === language;

        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

function isTranslationKey(key: string): key is TranslationKey {
    return Object.prototype.hasOwnProperty.call(translations["pt-BR"], key);
}

function setLanguage(language: Language): void {
    document.documentElement.lang = language;
    localStorage.setItem("preferredLanguage", language);

    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;

        if (!key || !isTranslationKey(key)) {
            console.warn(`Invalid translation key: ${key}`);
            return;
        }

        element.textContent = translations[language][key];
    });

    settingsButton?.setAttribute("aria-label", translations[language].openSettings);
    settingsCloseButton?.setAttribute("aria-label", translations[language].closeSettings);

    document.querySelector("#sidebarToggle")?.setAttribute("aria-label", translations[language].sidebarToggle);
    document.querySelector(".SidebarNavigation")?.setAttribute("aria-label", translations[language].sidebarNavigation);

    document.querySelectorAll<HTMLInputElement>("[data-i18n-placeholder]").forEach((element) => {
        const key = element.dataset.i18nPlaceholder;

        if (!key || !isTranslationKey(key)) return;

        element.placeholder = translations[language][key];
    });

    document.querySelector("#flashcardsCatalogClose")?.setAttribute("aria-label", translations[language].flashcardsCatalogClose);

    updateLanguageButtons(language);
    document.dispatchEvent(new Event("language-tool:language-change"));
}

const initialTheme: Theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";

const initialLanguage: Language = document.documentElement.lang === "en" ? "en" : "pt-BR";
updateThemeButtons(initialTheme);
setLanguage(initialLanguage);

document.documentElement.classList.add("i18n-ready");

themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const themeValue = button.dataset.themeValue;

        if (themeValue === "light" || themeValue === "dark") {
            setTheme(themeValue);
        }
    });
});

languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const languageValue = button.dataset.langValue;

        if (languageValue === "pt-BR" || languageValue === "en") {
            setLanguage(languageValue);
        }
    });
});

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