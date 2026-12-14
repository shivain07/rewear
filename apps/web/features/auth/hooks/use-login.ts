"use client";

import { useMutation } from "@tanstack/react-query";

import { login } from "@/features/auth/api/auth";
import { useEstablishSession } from "@/features/auth/hooks/use-establish-session";

export function useLogin() {
    const establishSession = useEstablishSession();

    return useMutation({
        mutationFn: login,
        onSuccess: establishSession,
    });
}
