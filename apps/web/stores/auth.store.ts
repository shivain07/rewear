import { create } from "zustand";

import type { AuthUser } from "@rewear/shared/auth";

export type { AuthUser };

export type SessionStatus = "pending" | "authenticated" | "anonymous";

export type RoleSwitchStatus = "idle" | "switching";

interface AuthState {
    user: AuthUser | null;
    accessToken: string | null;
    isAuthenticated: boolean;
    /**
     * `pending` until the first refresh attempt finishes.
     * A reload starts here because the access token is memory-only.
     */
    sessionStatus: SessionStatus;
    /** Current account role from the access token's user, when signed in. */
    role: AuthUser["role"] | null;
    roleSwitchStatus: RoleSwitchStatus;

    setAuth: (user: AuthUser, accessToken: string) => void;
    setAccessToken: (accessToken: string) => void;
    setRoleSwitchStatus: (status: RoleSwitchStatus) => void;
    clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    accessToken: null,
    isAuthenticated: false,
    sessionStatus: "pending",
    role: null,
    roleSwitchStatus: "idle",

    setAuth: (user, accessToken) =>
        set({
            user,
            accessToken,
            isAuthenticated: true,
            sessionStatus: "authenticated",
            role: user.role,
            roleSwitchStatus: "idle",
        }),

    setAccessToken: (accessToken) =>
        set({
            accessToken,
        }),

    setRoleSwitchStatus: (roleSwitchStatus) =>
        set({
            roleSwitchStatus,
        }),

    clearAuth: () =>
        set({
            user: null,
            accessToken: null,
            isAuthenticated: false,
            sessionStatus: "anonymous",
            role: null,
            roleSwitchStatus: "idle",
        }),
}));
