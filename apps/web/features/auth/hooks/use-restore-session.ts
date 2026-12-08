"use client";

import { useEffect } from "react";

import { refreshSession } from "@/features/auth/api/auth";
import { useAuthStore } from "@/stores/auth.store";

let restoreStarted = false;

export function useRestoreSession() {
    useEffect(() => {
        if (restoreStarted) {
            return;
        }

        restoreStarted = true;

        refreshSession()
            .then((session) => {
                useAuthStore
                    .getState()
                    .setAuth(session.data.user, session.data.accessToken);
            })
            .catch(() => {
                // Login can finish while this request is still in flight.
                // Only the untouched startup state should become anonymous.
                if (useAuthStore.getState().sessionStatus === "pending") {
                    useAuthStore.getState().clearAuth();
                }
            });
    }, []);
}
