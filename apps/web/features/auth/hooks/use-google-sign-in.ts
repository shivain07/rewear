"use client";

import { useMutation } from "@tanstack/react-query";

import { googleSignIn } from "@/features/auth/api/auth";
import { useEstablishSession } from "@/features/auth/hooks/use-establish-session";

export function useGoogleSignIn() {
    const establishSession = useEstablishSession();

    return useMutation({
        mutationFn: googleSignIn,
        onSuccess: establishSession,
    });
}
