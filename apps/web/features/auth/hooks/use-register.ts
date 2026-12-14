"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { register } from "@/features/auth/api/auth";
import { appRoutes } from "@/lib/api/endpoints";

export function useRegister() {
    const router = useRouter();

    return useMutation({
        mutationFn: register,
        onSuccess: (pending) => {
            const email = encodeURIComponent(pending.data.email);
            router.push(`${appRoutes.registerCheckEmail}?email=${email}`);
        },
    });
}
