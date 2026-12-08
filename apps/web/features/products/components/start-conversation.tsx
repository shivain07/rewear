"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createRequestSchema, type CreateRequestInput, type RequestType } from "@rewear/shared/requests";
import type { ListingType } from "@rewear/shared/products";

import { FormAlert } from "@/components/shared/form-alert";
import { TextAreaField } from "@/components/shared/text-area-field";
import { Button, buttonVariants } from "@/components/ui/button";
import { createRequest } from "@/features/requests/api/requests";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export function requestTypeForListing(listingType: ListingType | null): RequestType | null {
    if (listingType === "sale") {
        return "purchase";
    }

    if (listingType === "rent") {
        return "rent";
    }

    return null;
}

export function StartConversation({
    productId,
    sellerId,
    listingType,
    stock,
}: {
    productId: string;
    sellerId: string | null;
    listingType: ListingType | null;
    stock: number;
}) {
    const router = useRouter();
    const queryClient = useQueryClient();
    const sessionStatus = useAuthStore((state) => state.sessionStatus);
    const userId = useAuthStore((state) => state.user?.id);
    const requestType = requestTypeForListing(listingType);
    const request = useMutation({
        mutationFn: createRequest,
        onSuccess: async (response) => {
            await queryClient.invalidateQueries({ queryKey: ["conversations"] });
            router.push(appRoutes.conversation(response.data.conversation.id));
        },
    });
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateRequestInput>({
        resolver: zodResolver(createRequestSchema),
        defaultValues: {
            productId,
            type: requestType ?? "purchase",
            message: "",
        },
    });

    if (sessionStatus === "pending") {
        return <p className="type-body text-muted-foreground">Checking your session…</p>;
    }

    if (sessionStatus !== "authenticated") {
        return (
            <div className="grid gap-3">
                <p className="type-body text-muted-foreground">
                    Log in to message the seller about this listing.
                </p>
                <Link href={appRoutes.login} className={cn(buttonVariants(), "w-fit")}>
                    Log in to start a conversation
                </Link>
            </div>
        );
    }

    if (sellerId && userId === sellerId) {
        return (
            <p className="type-body text-muted-foreground">
                This is your listing. Buyer messages show up in your inbox.
            </p>
        );
    }

    if (!sellerId || !requestType || stock < 1) {
        return (
            <p className="type-body text-muted-foreground">
                This listing is not open for a new conversation.
            </p>
        );
    }

    const action = requestType === "rent" ? "rent request" : "purchase request";

    return (
        <form
            className="grid gap-4"
            noValidate
            onSubmit={handleSubmit((values) => {
                request.mutate({
                    ...values,
                    productId,
                    type: requestType,
                    message: values.message.trim(),
                });
            })}
        >
            <div className="grid gap-1">
                <h2 className="type-body font-medium">Start a conversation</h2>
                <p className="type-body text-muted-foreground">
                    Your message opens a chat and sends a {action}. ReWear does not take payment.
                </p>
            </div>
            <input type="hidden" {...register("productId")} />
            <input type="hidden" {...register("type")} />
            <TextAreaField
                id="conversation-message"
                label="Message"
                placeholder="Introduce yourself and say when you can collect the piece."
                error={errors.message?.message}
                {...register("message")}
            />
            <FormAlert
                message={
                    request.isError
                        ? getApiErrorMessage(request.error, "Unable to start the conversation.")
                        : null
                }
            />
            <Button type="submit" className="w-fit" disabled={request.isPending}>
                {request.isPending ? "Starting…" : "Start a conversation"}
            </Button>
        </form>
    );
}
