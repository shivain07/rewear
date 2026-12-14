"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendMessageSchema, type SendMessageInput } from "@rewear/shared/conversations";

import { ErrorState } from "@/components/shared/error-state";
import { FormAlert } from "@/components/shared/form-alert";
import { TextAreaField } from "@/components/shared/text-area-field";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    markConversationRead,
    sendMessage,
} from "@/features/conversations/api/conversations";
import { formatMessageTime } from "@/features/conversations/labels";
import { useConversationMessages } from "@/features/conversations/hooks/use-conversation-messages";
import { useConversations } from "@/features/conversations/hooks/use-conversations";
import { requestStatusLabels, requestTypeLabels } from "@/features/requests/labels";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";

export function ConversationThread({ conversationId }: { conversationId: string }) {
    const queryClient = useQueryClient();
    const userId = useAuthStore((state) => state.user?.id);
    const conversationsQuery = useConversations();
    const messagesQuery = useConversationMessages(conversationId);
    const summary = conversationsQuery.data?.data.find((item) => item.id === conversationId);
    const messages = [...(messagesQuery.data?.pages ?? [])]
        .reverse()
        .flatMap((page) => page.data.messages);
    const latestMessageId = messages.at(-1)?.id;
    const messagingOpen =
        !summary || summary.requestStatus === "pending" || summary.requestStatus === "accepted";
    const form = useForm<SendMessageInput>({
        resolver: zodResolver(sendMessageSchema),
        defaultValues: { body: "" },
    });
    const send = useMutation({
        mutationFn: (input: SendMessageInput) => sendMessage(conversationId, input),
        onSuccess: async () => {
            form.reset({ body: "" });
            await queryClient.invalidateQueries({
                queryKey: ["conversations", conversationId, "messages"],
            });
            await queryClient.invalidateQueries({ queryKey: ["conversations"] });
        },
    });

    useEffect(() => {
        if (!latestMessageId) {
            return;
        }

        let active = true;

        void markConversationRead(conversationId).then(() => {
            if (active) {
                void queryClient.invalidateQueries({ queryKey: ["conversations"] });
            }
        });

        return () => {
            active = false;
        };
    }, [conversationId, latestMessageId, queryClient]);

    return (
        <section className="page py-(--space-page)">
            <Link href={appRoutes.messages} className="type-body text-muted-foreground hover:text-foreground">
                Inbox
            </Link>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="type-title">{summary?.productTitle ?? "Conversation"}</h1>
                    {summary ? (
                        <p className="type-body mt-2 text-muted-foreground">
                            {requestTypeLabels[summary.requestType]} ·{" "}
                            {requestStatusLabels[summary.requestStatus]}
                        </p>
                    ) : null}
                </div>
                {summary ? (
                    <Link href={appRoutes.product(summary.productId)} className="type-body underline-offset-4 hover:underline">
                        View listing
                    </Link>
                ) : null}
            </div>

            <div className="mt-8 grid gap-4">
                {messagesQuery.hasNextPage ? (
                    <Button
                        type="button"
                        variant="outline"
                        className="w-fit"
                        disabled={messagesQuery.isFetchingNextPage}
                        onClick={() => messagesQuery.fetchNextPage()}
                    >
                        {messagesQuery.isFetchingNextPage ? "Loading…" : "Earlier messages"}
                    </Button>
                ) : null}
                {messagesQuery.isLoading ? (
                    <p className="type-body text-muted-foreground">Loading messages…</p>
                ) : null}
                {messagesQuery.isError ? (
                    <ErrorState
                        message={getApiErrorMessage(messagesQuery.error, "Unable to load messages.")}
                        onRetry={() => messagesQuery.refetch()}
                    />
                ) : null}
                {messagesQuery.isSuccess && messages.length === 0 ? (
                    <p className="type-body text-muted-foreground">No messages in this conversation yet.</p>
                ) : null}
                <ol className="grid gap-3">
                    {messages.map((message) => {
                        const mine = message.senderId === userId;

                        return (
                            <li key={message.id} className={cn("grid", mine ? "justify-items-end" : "justify-items-start")}>
                                <div className={cn("surface max-w-[36rem] px-4 py-3", mine && "bg-secondary")}>
                                    <p className="type-body whitespace-pre-wrap">{message.body}</p>
                                    <p className="type-body mt-2 text-muted-foreground">
                                        {mine ? "You" : summary?.otherParticipantName ?? "Them"}
                                        {message.createdAt ? ` · ${formatMessageTime(message.createdAt)}` : ""}
                                    </p>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>

            {messagingOpen ? (
                <form
                    className="mt-8 grid gap-4"
                    noValidate
                    onSubmit={form.handleSubmit((values) => {
                        send.mutate({ body: values.body.trim() });
                    })}
                >
                    <TextAreaField
                        id="message-body"
                        label="Message"
                        error={form.formState.errors.body?.message}
                        {...form.register("body")}
                    />
                    <FormAlert
                        message={
                            send.isError
                                ? getApiErrorMessage(send.error, "Unable to send the message.")
                                : null
                        }
                    />
                    <Button type="submit" className="w-fit" disabled={send.isPending}>
                        {send.isPending ? "Sending…" : "Send"}
                    </Button>
                </form>
            ) : (
                <p className="type-body mt-8 text-muted-foreground">
                    <Badge variant="secondary">{summary ? requestStatusLabels[summary.requestStatus] : "Closed"}</Badge>
                    <span className="ml-2">This conversation is closed.</span>
                </p>
            )}
        </section>
    );
}
