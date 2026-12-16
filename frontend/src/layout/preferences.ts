import { translations, type Language, type TranslationKey } from "../translations.js";

type Theme = "light" | "dark";

const themeButtons = document.querySelectorAll<HTMLButtonElement>(".ThemeOption");
const languageButtons = document.querySelectorAll<HTMLButtonElement>(".LanguageOption");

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

    document.querySelector("#settingsButton")?.setAttribute("aria-label", translations[language].openSettings);
    document.querySelector("#settingsCloseButton")?.setAttribute("aria-label", translations[language].closeSettings);
    document.querySelector("#sidebarToggle")?.setAttribute("aria-label", translations[language].sidebarToggle);
    document.querySelector(".SidebarNavigation")?.setAttribute("aria-label", translations[language].sidebarNavigation);
    document.querySelector("#flashcardsCatalogClose")?.setAttribute("aria-label", translations[language].flashcardsCatalogClose);

    document.querySelectorAll<HTMLInputElement>("[data-i18n-placeholder]").forEach((element) => {
        const key = element.dataset.i18nPlaceholder;

        if (!key || !isTranslationKey(key)) return;

        element.placeholder = translations[language][key];
    });

    updateLanguageButtons(language);
    document.dispatchEvent(new Event("language-tool:language-change"));
}

export function initializePreferences(): void {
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
}