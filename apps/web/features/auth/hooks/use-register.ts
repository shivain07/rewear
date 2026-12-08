"use client";

import { useMutation } from "@tanstack/react-query";

import { register } from "@/features/auth/api/auth";
import { useEstablishSession } from "@/features/auth/hooks/use-establish-session";

export function useRegister() {
    const establishSession = useEstablishSession();

    return useMutation({
        mutationFn: register,
        onSuccess: establishSession,
    });
}
