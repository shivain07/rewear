"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, MessageCircle, Plus, Search, UserRound } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import { useConversations } from "@/features/conversations/hooks/use-conversations";
import { unreadTotal } from "@/features/conversations/labels";
import { Badge } from "../ui/badge";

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

function MessagesUnreadBadge({ count }: { count: number }) {
    if (count <= 0) {
        return null;
    }

    return (
        <Badge
            className={cn(
                "pointer-events-none absolute top-1 right-1 flex h-5 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border-2 border-background bg-destructive py-0 text-[11px] leading-none font-semibold text-destructive-foreground tabular-nums [&]:rounded-full text-white",
                count > 99 ? "min-w-[1.625rem] px-1" : count > 9 ? "min-w-5 px-1" : "size-5 p-0",
            )}
        >
            {count > 99 ? "99+" : count}
        </Badge>
    );
}

export function MobileNavigation() {
    const pathname = usePathname();
    const sessionStatus = useAuthStore((state) => state.sessionStatus);
    const signedIn = sessionStatus === "authenticated";
    const conversations = useConversations();

    const unreadCount =
        conversations.data?.data.reduce(
            (sum, conversation) => sum + unreadTotal(conversation.unreadCount),
            0,
        ) ?? 0;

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
                    const isInbox = item.href === appRoutes.messages;
                    const inboxAriaLabel =
                        isInbox && unreadCount > 0
                            ? `${item.label}, ${unreadCount} unread`
                            : item.label;

                    return (
                        <li key={item.label}>
                            <Link
                                href={href}
                                aria-current={current ? "page" : undefined}
                                aria-label={inboxAriaLabel}
                                className={cn(
                                    "flex h-full flex-col items-center justify-center gap-1 text-[0.6875rem] text-muted-foreground",
                                    current && "text-foreground",
                                )}
                            >
                                <span className="relative inline-flex">
                                    <Icon className="size-5" aria-hidden />
                                    {isInbox ? (
                                        <MessagesUnreadBadge count={unreadCount} />
                                    ) : null}
                                </span>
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
    const conversations = useConversations();

    const unreadCount =
        conversations.data?.data.reduce(
            (sum, conversation) => sum + unreadTotal(conversation.unreadCount),
            0,
        ) ?? 0;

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
                aria-label={
                    unreadCount > 0 ? `Messages, ${unreadCount} unread` : "Messages"
                }
                className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "relative")}
            >
                <MessageCircle />
                <MessagesUnreadBadge count={unreadCount} />
            </Link>
        </div>
    );
}
