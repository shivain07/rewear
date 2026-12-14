"use client";

import { useMutation } from "@tanstack/react-query";
import type { UserRole } from "@rewear/shared/auth";

import { becomeBuyer, becomeSeller } from "@/features/auth/api/auth";
import { useAuthStore } from "@/stores/auth.store";

export function useSwitchRole() {
    const setAuth = useAuthStore((state) => state.setAuth);
    const setRoleSwitchStatus = useAuthStore((state) => state.setRoleSwitchStatus);

    return useMutation({
        mutationFn: (role: Exclude<UserRole, "admin">) =>
            role === "seller" ? becomeSeller() : becomeBuyer(),
        onMutate: () => {
            setRoleSwitchStatus("switching");
        },
        onSuccess: (session) => {
            setAuth(session.data.user, session.data.accessToken);
        },
        onSettled: () => {
            setRoleSwitchStatus("idle");
        },
    });
}
