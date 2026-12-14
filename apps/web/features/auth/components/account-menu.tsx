"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { roleLabels } from "@/features/auth/labels";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { appRoutes } from "@/lib/api/endpoints";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";

export function AccountMenu() {
    const sessionStatus = useAuthStore((state) => state.sessionStatus);
    const user = useAuthStore((state) => state.user);
    const logout = useLogout();

    if (sessionStatus === "pending") {
        return (
            <div
                className="h-(--control-height) w-28 animate-pulse rounded-md bg-muted"
                aria-hidden
            />
        );
    }

    if (sessionStatus !== "authenticated" || !user) {
        return (
            <div className="flex items-center gap-1">
                <Link
                    href={appRoutes.login}
                    className={cn(buttonVariants({ variant: "ghost" }))}
                >
                    Log in
                </Link>
                <Link href={appRoutes.register} className={cn(buttonVariants())}>
                    Sign up
                </Link>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger
                    className={cn(buttonVariants({ variant: "ghost" }), "max-w-40")}
                >
                    <span className="truncate">{user.name}</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                    <DropdownMenuGroup>
                        <DropdownMenuLabel>
                            {roleLabels[user.role]}
                        </DropdownMenuLabel>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem render={<Link href={appRoutes.profile} />}>
                        Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem render={<Link href={appRoutes.favourites} />}>
                        Favourites
                    </DropdownMenuItem>
                    <DropdownMenuItem render={<Link href={appRoutes.requests} />}>
                        Your requests
                    </DropdownMenuItem>
                    <DropdownMenuItem render={<Link href={appRoutes.messages} />}>
                        Messages
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        disabled={logout.isPending}
                        onClick={() => logout.mutate()}
                    >
                        {logout.isPending ? "Logging out..." : "Log out"}
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            {logout.isError ? (
                <p className="type-body max-w-48 text-destructive" role="alert">
                    {getApiErrorMessage(logout.error, "Unable to log out. Please try again.")}
                </p>
            ) : null}
        </div>
    );
}
