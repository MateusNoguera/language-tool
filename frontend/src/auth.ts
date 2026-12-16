import { initializePreferences } from "./layout/preferences.js";

initializePreferences();

const authForm = document.querySelector<HTMLFormElement>(".AuthForm");

authForm?.addEventListener("submit", (event) => {
    event.preventDefault();
});