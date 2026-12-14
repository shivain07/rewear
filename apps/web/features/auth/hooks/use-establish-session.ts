"use client";

import { useRouter } from "next/navigation";
import type { ApiResponse } from "@rewear/shared/common";
import type { AuthSession } from "@rewear/shared/auth";

import { appRoutes } from "@/lib/api/endpoints";
import { useAuthStore } from "@/stores/auth.store";

export function useEstablishSession() {
    const router = useRouter();
    const setAuth = useAuthStore((state) => state.setAuth);

    return (session: ApiResponse<AuthSession>) => {
        setAuth(session.data.user, session.data.accessToken);
        router.push(appRoutes.home);
    };
}
