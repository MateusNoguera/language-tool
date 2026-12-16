import { apiRequest } from "./api.js";

export interface AuthUser {
    id: number;
    name: string;
    email: string;
}

export interface RegisterResponse extends AuthUser {
    is_active: boolean;
    created_at: string;
}

export interface LoginResponse {
    token: string;
    expires_in: number;
    user: AuthUser;
}

export interface CurrentUser extends AuthUser {
    is_active: boolean;
    created_at: string;
}

export async function register(name: string, email: string, password: string): Promise<RegisterResponse> {
    return apiRequest<RegisterResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password })
    });
}

export async function login(email: string, password: string): Promise<LoginResponse> {
    return apiRequest<LoginResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
    });
}

export async function getCurrentUser(): Promise<CurrentUser> {
    return apiRequest<CurrentUser>("/users/me");
}