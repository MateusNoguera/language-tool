import { API_BASE_URL } from "../config/api.js";
import { getToken, clearToken } from "./session.js";

export class ApiError extends Error {
    constructor(public readonly status: number, message: string) {
        super(message);
        this.name = "ApiError";
    }
}

export async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers = new Headers(options.headers);

    headers.set("Accept", "application/json");

    const token = getToken();

    if (token && !headers.has("Authorization") && !endpoint.startsWith("/auth/")) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    if (typeof options.body === "string" && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers
    });

    if (!response.ok) {

        if (response.status === 401 && token && getToken() === token && !endpoint.startsWith("/auth/")) {
            clearToken();
            document.dispatchEvent(new Event("language-tool:session-expired"));
        }
        
        const error = await response.json().catch(() => null);

        const message = typeof error?.message === "string"
            ? error.message
            : "Request failed.";

        throw new ApiError(response.status, message);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return await response.json() as T;
}