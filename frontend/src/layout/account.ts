import { getCurrentUser, type CurrentUser } from "../services/auth.js";
import { getToken, clearToken } from "../services/session.js";

let currentUser: CurrentUser | null = null;

export function getAuthenticatedUser(): CurrentUser | null {
    return currentUser;
}

function setCurrentUser(user: CurrentUser | null): void {
    currentUser = user;

    document.dispatchEvent(new Event("language-tool:account-change"));
}

export function logout(): void {
    clearToken();
    setCurrentUser(null);
}

export async function initializeAccount(): Promise<void> {
    document.addEventListener("language-tool:session-expired", logout);

    const token = getToken();

    if (!token) return;

    try {
        const user = await getCurrentUser();

        if (getToken() === token) {
            setCurrentUser(user);
        }
    } catch (error) {
        console.error("Failed to initialize account:", error);
    }
}