import { initializePreferences } from "./layout/preferences.js";
import { translations, type Language, type TranslationKey } from "./translations.js";
import { register, login } from "./services/auth.js";
import { saveToken } from "./services/session.js";
import { ApiError } from "./services/api.js";

const authForm = document.querySelector<HTMLFormElement>(".AuthForm");
const authMessage = document.querySelector<HTMLElement>(".AuthMessage");
const submitButton = document.querySelector<HTMLButtonElement>(".AuthSubmitButton");

const isRegisterPage = authForm?.id === "registerForm";
const defaultButtonKey = isRegisterPage ? "registerButton" : "loginButton";

let currentMessageKey: TranslationKey | null = null;
let isSubmitting = false;

function translate(key: TranslationKey): string {
    const language: Language = document.documentElement.lang === "en" ? "en" : "pt-BR";

    return translations[language][key];
}

function showMessage(key: TranslationKey, type: "error" | "success"): void {
    if (!authMessage) return;

    currentMessageKey = key;

    authMessage.textContent = translate(key);
    authMessage.dataset.type = type;
    authMessage.hidden = false;
}

function clearMessage(): void {
    if (!authMessage) return;

    currentMessageKey = null;

    authMessage.textContent = "";
    authMessage.hidden = true;

    delete authMessage.dataset.type;
}

function updateButton(): void {
    if (!submitButton) return;

    const key = isSubmitting
        ? isRegisterPage ? "authRegistering" : "authLoggingIn"
        : defaultButtonKey;

    submitButton.disabled = isSubmitting;
    submitButton.dataset.i18n = key;
    submitButton.textContent = translate(key);
}

function setSubmitting(value: boolean): void {
    isSubmitting = value;
    updateButton();
}

function getErrorKey(error: unknown): TranslationKey {
    if (error instanceof ApiError) {
        if (error.status === 401) return "authInvalidCredentials";
        if (error.status === 409) return "authEmailAlreadyRegistered";
        if (error.status === 400) return "authInvalidData";

        return "authRequestFailed";
    }

    if (error instanceof TypeError) return "authConnectionError";

    return "authRequestFailed";
}

initializePreferences();

document.addEventListener("language-tool:language-change", () => {
    if (authMessage && currentMessageKey) {
        authMessage.textContent = translate(currentMessageKey);
    }

    updateButton();
});

authForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    clearMessage();

    const formData = new FormData(authForm);

    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const password = String(formData.get("password") ?? "");

    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMessage("authInvalidEmail", "error");
        return;
    }

    if ([...password].length < 8 || new TextEncoder().encode(password).length > 72 || password.includes("\0")) {
        showMessage(isRegisterPage ? "authInvalidPassword" : "authInvalidCredentials", "error");
        return;
    }

    const name = String(formData.get("name") ?? "").trim();
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (isRegisterPage) {
        if (name.length < 2 || name.length > 100) {
            showMessage("authInvalidName", "error");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("authPasswordMismatch", "error");
            return;
        }
    }

    setSubmitting(true);

    try {
        if (isRegisterPage) {
            await register(name, email, password);

            window.location.replace("./login.html?registered=1");
        } else {
            const result = await login(email, password);

            saveToken(result.token);

            window.location.replace("./index.html");
        }
    } catch (error) {
        showMessage(getErrorKey(error), "error");
    } finally {
        setSubmitting(false);
    }
});

if (!isRegisterPage && new URLSearchParams(window.location.search).get("registered") === "1") {
    showMessage("authRegisterSuccess", "success");
    window.history.replaceState(null, "", window.location.pathname);
}