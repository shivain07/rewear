"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, MessageCircle, Plus, Search, UserRound } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";

const items = [
    { href: appRoutes.landing, label: "Home", icon: Home },
    { href: appRoutes.search, label: "Search", icon: Search },
    { href: appRoutes.sell, label: "Sell", icon: Plus },
    { href: appRoutes.messages, label: "Inbox", icon: MessageCircle },
    { href: appRoutes.profile, label: "Profile", icon: UserRound },
] as const;

function isCurrent(pathname: string, href: string) {
    if (href === appRoutes.landing) {
        return pathname === appRoutes.landing;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNavigation() {
    const pathname = usePathname();
    const sessionStatus = useAuthStore((state) => state.sessionStatus);
    const signedIn = sessionStatus === "authenticated";

    return (
        <nav
            aria-label="Primary"
            className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background md:hidden"
        >
            <ul className="grid h-(--mobile-nav-height) grid-cols-5">
                {items.map((item) => {
                    const href =
                        item.href === appRoutes.profile && !signedIn
                            ? appRoutes.login
                            : item.href === appRoutes.sell && !signedIn
                              ? appRoutes.login
                              : item.href === appRoutes.messages && !signedIn
                                ? appRoutes.login
                                : item.href;
                    const current = isCurrent(pathname, item.href);
                    const Icon = item.icon;

                    return (
                        <li key={item.label}>
                            <Link
                                href={href}
                                aria-current={current ? "page" : undefined}
                                className={cn(
                                    "flex h-full flex-col items-center justify-center gap-1 text-[0.6875rem] text-muted-foreground",
                                    current && "text-foreground",
                                )}
                            >
                                <Icon className="size-5" aria-hidden />
                                {item.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

export function HeaderShortcuts() {
    return (
        <div className="hidden items-center md:flex">
            <Link
                href={appRoutes.favourites}
                aria-label="Favourites"
                className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
            >
                <Heart />
            </Link>
            <Link
                href={appRoutes.messages}
                aria-label="Messages"
                className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
            >
                <MessageCircle />
            </Link>
        </div>
    );
}
