import type { ApiResponse } from "@rewear/shared/common";
import type {
    AuthSession,
    AuthUser,
    GoogleSignInInput,
    LoginInput,
    RegisterInput,
    RegisterPending,
    ResendVerificationInput,
} from "@rewear/shared/auth";

import { api, refreshClient } from "@/lib/api/axios";
import { authApi } from "@/lib/api/endpoints";

export type LogoutResponse = {
    success: true;
    message?: string;
};

let refreshPromise: Promise<ApiResponse<AuthSession>> | null = null;

export async function register(input: RegisterInput) {
    const response = await api.post<ApiResponse<RegisterPending>>(
        authApi.register,
        input,
    );

    return response.data;
}

export async function verifyEmail(token: string) {
    const response = await api.get<{ success: true; message?: string }>(
        authApi.verifyEmail,
        { params: { token } },
    );

    return response.data;
}

export async function resendVerification(input: ResendVerificationInput) {
    const response = await api.post<{ success: true; message?: string }>(
        authApi.resendVerification,
        input,
    );

    return response.data;
}

export async function googleSignIn(idToken: GoogleSignInInput["idToken"]) {
    const response = await api.post<ApiResponse<AuthSession>>(authApi.google, {
        idToken,
    });

    return response.data;
}

export async function login(input: LoginInput) {
    const response = await api.post<ApiResponse<AuthSession>>(
        authApi.login,
        input,
    );

    return response.data;
}

export function refreshSession() {
    if (!refreshPromise) {
        refreshPromise = refreshClient
            .post<ApiResponse<AuthSession>>(authApi.refresh)
            .then((response) => response.data)
            .finally(() => {
                refreshPromise = null;
            });
    }

    return refreshPromise;
}

export async function logout() {
    const response = await api.post<LogoutResponse>(authApi.logout);

    return response.data;
}

export async function getCurrentUser() {
    const response = await api.get<ApiResponse<AuthUser>>(authApi.me);

    return response.data;
}

export async function becomeSeller() {
    const response = await api.post<ApiResponse<AuthSession>>(authApi.becomeSeller);

    return response.data;
}

export async function becomeBuyer() {
    const response = await api.post<ApiResponse<AuthSession>>(authApi.becomeBuyer);

    return response.data;
}
