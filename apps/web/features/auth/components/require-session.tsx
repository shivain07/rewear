"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { appRoutes } from "@/lib/api/endpoints";
import { useAuthStore } from "@/stores/auth.store";

export function RequireSession({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const sessionStatus = useAuthStore((state) => state.sessionStatus);

    useEffect(() => {
        if (sessionStatus === "anonymous") {
            router.replace(appRoutes.login);
        }
    }, [router, sessionStatus]);

    if (sessionStatus === "pending") {
        return (
            <section className="page py-(--space-page)">
                <div
                    className="h-8 w-48 animate-pulse rounded-md bg-muted"
                    aria-hidden
                />
                <p className="type-body mt-4 text-muted-foreground">Checking your session…</p>
            </section>
        );
    }

    if (sessionStatus === "anonymous") {
        return (
            <section className="page py-(--space-page)">
                <p className="type-body text-muted-foreground">Redirecting to log in…</p>
            </section>
        );
    }

    return children;
}
