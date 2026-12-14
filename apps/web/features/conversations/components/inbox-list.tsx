"use client";

import { useState } from "react";
import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { PriceDisplay } from "@/components/shared/price-display";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatMessageTime, unreadTotal } from "@/features/conversations/labels";
import { useConversations } from "@/features/conversations/hooks/use-conversations";
import { requestStatusLabels, requestTypeLabels } from "@/features/requests/labels";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";
import { RefreshCcw } from "lucide-react";

const REFRESH_FEEDBACK_MS = 700;

function wait(ms: number) {
    return new Promise<void>((resolve) => {
        window.setTimeout(resolve, ms);
    });
}

export function InboxList() {
    const conversationsQuery = useConversations();
    const conversations = conversationsQuery.data?.data ?? [];
    const [isRefreshing, setIsRefreshing] = useState(false);

    async function handleRefresh() {
        if (isRefreshing) {
            return;
        }

        setIsRefreshing(true);
        const started = Date.now();

        try {
            await conversationsQuery.refetch();
        } finally {
            const remaining = REFRESH_FEEDBACK_MS - (Date.now() - started);
            if (remaining > 0) {
                await wait(remaining);
            }
            setIsRefreshing(false);
        }
    }

    if (conversationsQuery.isLoading) {
        return <p className="type-body text-muted-foreground">Loading conversations…</p>;
    }

    if (conversationsQuery.isError) {
        return (
            <ErrorState
                message={getApiErrorMessage(conversationsQuery.error, "Unable to load conversations.")}
                onRetry={() => conversationsQuery.refetch()}
            />
        );
    }

    if (conversations.length === 0) {
        return (
            <EmptyState
                title="No conversations yet"
                description="Open a listing and start a conversation with the seller."
                action={
                    <Link href={appRoutes.search} className={cn(buttonVariants({ variant: "outline" }))}>
                        Browse listings
                    </Link>
                }
            />
        );
    }

    return (
        <>
            <div className="mb-3 flex items-center justify-end">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="text-muted-foreground shadow-none hover:text-foreground"
                    disabled={isRefreshing}
                    aria-busy={isRefreshing}
                    onClick={() => void handleRefresh()}
                >
                    <RefreshCcw
                        aria-hidden
                        className={cn("size-4", isRefreshing && "animate-spin")}
                    />
                    {isRefreshing ? "Refreshing…" : "Refresh"}
                </Button>
            </div>
            <ul className="grid gap-3">
                {conversations.map((conversation) => {
                    const unread = unreadTotal(conversation.unreadCount);

                    return (
                        <li key={conversation.id}>
                            <Link
                                href={appRoutes.conversation(conversation.id)}
                                className="surface grid gap-2 p-(--space-panel) hover:bg-muted"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div className="grid gap-1">
                                        <p className="type-body font-medium">{conversation.productTitle}</p>
                                        <p className="type-body text-muted-foreground">
                                            {requestTypeLabels[conversation.requestType]} ·{" "}
                                            {/* {conversation.isBuyer ? "You asked" : "Buyer asked"} */}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <PriceDisplay amount={conversation.productPrice} />
                                        {unread > 0 ? <Badge>{unread} new</Badge> : null}
                                    </div>
                                </div>
                                <p className="type-body line-clamp-2">
                                    {conversation.lastMessageBody ?? "No message yet"}
                                </p>
                                <p className="type-body text-muted-foreground">
                                    {requestStatusLabels[conversation.requestStatus]}
                                    {conversation.lastMessageAt
                                        ? ` · ${formatMessageTime(conversation.lastMessageAt)}`
                                        : ""}
                                </p>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}
