"use client";

import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { PriceDisplay } from "@/components/shared/price-display";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { useConversations } from "@/features/conversations/hooks/use-conversations";
import { cancelRequest, listSentRequests } from "@/features/requests/api/requests";
import { requestStatusLabels, requestTypeLabels } from "@/features/requests/labels";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";

export function SentRequests() {
    const queryClient = useQueryClient();

    const sentRequestsQuery = useQuery({
        queryKey: ["requests", "sent"],
        queryFn: listSentRequests,
        refetchInterval: 15_000,
    });

    const conversationsQuery = useConversations();
    const updateRequest = useMutation({
        mutationFn: ({ id, action }: { id: string; action: "cancel" }) => cancelRequest(id),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["requests", "sent"] });
            await queryClient.invalidateQueries({ queryKey: ["conversations"] });
        },
    });
    const requests = sentRequestsQuery.data?.data ?? [];

    if (sentRequestsQuery.isLoading) {
        return <p className="type-body text-muted-foreground">Loading requests…</p>;
    }

    if (sentRequestsQuery.isError) {
        return (
            <ErrorState
                message={getApiErrorMessage(sentRequestsQuery.error, "Unable to load requests.")}
                onRetry={() => sentRequestsQuery.refetch()}
            />
        );
    }

    if (requests.length === 0) {
        return (
            <EmptyState
                title="No requests sent yet"
                description="When you start a conversation with a seller it shows up here."
            />
        );
    }

    return (
        <ul className="grid gap-3">
            {requests.map((item) => {
                const conversation = conversationsQuery.data?.data.find(
                    (entry) => entry.requestId === item.request.id,
                );
                const pending = item.request.status === "pending";
                const busy =
                    updateRequest.isPending && updateRequest.variables?.id === item.request.id;

                return (
                    <li key={item.request.id} className="surface grid gap-3 p-(--space-panel)">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="grid gap-1">
                                <Link
                                    href={appRoutes.product(item.product.id)}
                                    className="type-body font-medium underline-offset-4 hover:underline"
                                >
                                    {item.product.title}
                                </Link>
                                <p className="type-body text-muted-foreground">
                                    {requestTypeLabels[item.request.type]}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <PriceDisplay amount={item.product.price} />
                                <Badge variant={pending ? "secondary" : "outline"}>
                                    {requestStatusLabels[item.request.status]}
                                </Badge>
                            </div>
                        </div>
                        {updateRequest.isError && updateRequest.variables?.id === item.request.id ? (
                            <p role="alert" className="type-body text-destructive">
                                {getApiErrorMessage(updateRequest.error, "Unable to update this request.")}
                            </p>
                        ) : null}
                        <div className="flex flex-wrap gap-2">
                            {pending ? (
                                <>

                                    <Button
                                        type="button"
                                        variant="destructive"
                                        disabled={busy}
                                        onClick={() =>
                                            updateRequest.mutate({ id: item.request.id, action: "cancel" })
                                        }
                                    >
                                        Cancel
                                    </Button>
                                </>
                            ) : null}
                            {conversation ? (
                                <Link
                                    href={appRoutes.conversation(conversation.id)}
                                    className={cn(buttonVariants({ variant: "outline" }))}
                                >
                                    Open conversation
                                </Link>
                            ) : null}
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}
