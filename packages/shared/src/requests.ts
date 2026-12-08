import { z } from "zod";

export const requestTypeSchema = z.enum(["purchase", "rent"]);

export const requestStatusSchema = z.enum([
    "pending",
    "accepted",
    "declined",
    "cancelled",
    "closed",
]);

export const createRequestSchema = z.object({
    productId: z.string().uuid(),

    type: requestTypeSchema,

    message: z
        .string()
        .trim()
        .min(1, "Message is required")
        .max(1000, "Message cannot exceed 1000 characters"),
});

export const requestSchema = z.object({
    id: z.string().uuid(),
    productId: z.string().uuid(),
    buyerId: z.string().uuid(),
    sellerId: z.string().uuid(),
    type: requestTypeSchema,
    status: requestStatusSchema,
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
});

export const requestListItemSchema = z.object({
    request: requestSchema,
    product: z.object({
        id: z.string().uuid(),
        title: z.string(),
        price: z.number().int(),
        listingType: z.enum(["sale", "rent"]).nullable(),
    }),
});

export type RequestType = z.infer<typeof requestTypeSchema>;
export type RequestStatus = z.infer<typeof requestStatusSchema>;
export type CreateRequestInput = z.infer<typeof createRequestSchema>;
export type ProductRequest = z.infer<typeof requestSchema>;
export type RequestListItem = z.infer<typeof requestListItemSchema>;

/**
 * `POST /api/requests` also returns the conversation and first message.
 * The notification row is present on the payload and is not needed by clients.
 */
export type CreatedRequestResult = {
    request: ProductRequest;
    conversation: {
        id: string;
        requestId: string;
        buyerId: string;
        sellerId: string;
        createdAt: string;
        updatedAt: string;
    };
    message: {
        id: string;
        conversationId: string;
        senderId: string;
        body: string;
        readAt: string | null;
        createdAt: string;
    };
    product: {
        id: string;
        title: string;
    };
};
