"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";

export function LandingActions() {
    const sessionStatus = useAuthStore((state) => state.sessionStatus);

    if (sessionStatus === "pending") {
        return (
            <div
                className="h-(--control-height) w-56 animate-pulse rounded-md bg-muted"
                aria-hidden
            />
        );
    }

    if (sessionStatus === "authenticated") {
        return (
            <div className="flex flex-wrap gap-2">
                <Link href={appRoutes.home} className={cn(buttonVariants())}>
                    Go to home
                </Link>
                <Link
                    href={appRoutes.search}
                    className={cn(buttonVariants({ variant: "outline" }))}
                >
                    Search listings
                </Link>
            </div>
        );
    }

    return (
        <div className="flex flex-wrap gap-2">
            <Link href={appRoutes.search} className={cn(buttonVariants())}>
                Search listings
            </Link>
            <Link
                href={appRoutes.register}
                className={cn(buttonVariants({ variant: "outline" }))}
            >
                Create account
            </Link>
        </div>
    );
}
