import { getAuthenticatedUser, logout } from "./account.js";

export function initializeAccountMenu(): void {
    const accountControl = document.querySelector<HTMLElement>(".AccountControl");
    const accountLogin = document.querySelector<HTMLAnchorElement>("#accountLogin");
    const accountButton = document.querySelector<HTMLButtonElement>("#accountButton");
    const accountButtonName = document.querySelector<HTMLElement>("#accountButtonName");
    const accountMenu = document.querySelector<HTMLElement>("#accountMenu");
    const accountName = document.querySelector<HTMLElement>("#accountName");
    const accountEmail = document.querySelector<HTMLElement>("#accountEmail");
    const accountLogout = document.querySelector<HTMLButtonElement>("#accountLogout");

    if (!accountControl || !accountLogin || !accountButton || !accountButtonName || !accountMenu || !accountName || !accountEmail || !accountLogout) return;

    function closeMenu(): void {
        accountMenu!.hidden = true;
        accountButton!.setAttribute("aria-expanded", "false");
    }

    function toggleMenu(): void {
        const isOpen = accountButton!.getAttribute("aria-expanded") === "true";

        accountMenu!.hidden = isOpen;
        accountButton!.setAttribute("aria-expanded", String(!isOpen));

        if (!isOpen) {
            accountLogout!.focus();
        }
    }

    function updateAccountMenu(): void {
        const user = getAuthenticatedUser();

        accountLogin!.hidden = user !== null;
        accountButton!.hidden = user === null;

        accountButtonName!.textContent = user?.name ?? "";
        accountName!.textContent = user?.name ?? "";
        accountEmail!.textContent = user?.email ?? "";

        if (user) {
            accountButton!.setAttribute("aria-label", user.name);
        } else {
            accountButton!.removeAttribute("aria-label");
            closeMenu();
        }
    }

    accountButton.addEventListener("click", toggleMenu);

    accountLogout.addEventListener("click", () => {
        logout();
        accountLogin.focus();
    });

    document.addEventListener("click", (event) => {
        if (event.target instanceof Node && !accountControl.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !accountMenu.hidden) {
            closeMenu();
            accountButton.focus();
        }
    });

    accountControl.addEventListener("focusout", (event) => {
        if (!(event.relatedTarget instanceof Node) || !accountControl.contains(event.relatedTarget)) {
            closeMenu();
        }
    });

    document.addEventListener("language-tool:account-change", updateAccountMenu);

    updateAccountMenu();
}