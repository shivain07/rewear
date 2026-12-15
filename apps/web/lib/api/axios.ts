import axios, { type InternalAxiosRequestConfig } from "axios";

import { authApi, apiBaseUrl } from "@/lib/api/endpoints";
import { useAuthStore } from "@/stores/auth.store";

export { apiBaseUrl };

const AUTH_ROUTES_WITHOUT_REFRESH = [
    authApi.login,
    authApi.register,
    authApi.verifyEmail,
    authApi.resendVerification,
    authApi.google,
    authApi.refresh,
    authApi.logout,
];

type RetriableRequestConfig = InternalAxiosRequestConfig & {
    _retry?: boolean;
};

function skipsTokenRefresh(url: string | undefined) {
    if (!url) {
        return false;
    }

    return AUTH_ROUTES_WITHOUT_REFRESH.some((path) => url.includes(path));
}

const clientOptions = {
    baseURL: apiBaseUrl,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
};

/**
 * Cookie-only client for refresh.
 * It has no interceptors, so a failed refresh cannot call itself again.
 */
export const refreshClient = axios.create(clientOptions);

export const api = axios.create(clientOptions);

api.interceptors.request.use((config) => {
    const accessToken = useAuthStore.getState().accessToken;

    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error: unknown) => {
        if (!axios.isAxiosError(error)) {
            return Promise.reject(error);
        }

        const original = error.config as RetriableRequestConfig | undefined;

        if (
            !original ||
            error.response?.status !== 401 ||
            original._retry ||
            skipsTokenRefresh(original.url)
        ) {
            return Promise.reject(error);
        }

        const authState = useAuthStore.getState();
        const tokenAtFailure = authState.accessToken;

        if (authState.sessionStatus === "anonymous") {
            return Promise.reject(error);
        }

        // Startup restore already refreshes; unauthenticated requests should not retry refresh.
        if (!tokenAtFailure && authState.sessionStatus === "pending") {
            return Promise.reject(error);
        }

        original._retry = true;

        try {
            const { refreshSession } = await import("@/features/auth/api/auth");
            const session = await refreshSession();
            const currentToken = useAuthStore.getState().accessToken;

            if (currentToken !== tokenAtFailure) {
                if (!currentToken) {
                    return Promise.reject(error);
                }

                original.headers.Authorization = `Bearer ${currentToken}`;
                return api(original);
            }

            useAuthStore
                .getState()
                .setAuth(session.data.user, session.data.accessToken);
            original.headers.Authorization = `Bearer ${session.data.accessToken}`;

            return api(original);
        } catch (refreshError) {
            if (useAuthStore.getState().accessToken === tokenAtFailure) {
                useAuthStore.getState().clearAuth();
            }

            return Promise.reject(refreshError);
        }
    },
);
