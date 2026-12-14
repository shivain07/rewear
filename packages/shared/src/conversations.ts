import { z } from "zod";

import type { ApiResponse } from "./common.js";
import type { RequestStatus, RequestType } from "./requests.js";

export const sendMessageSchema = z.object({
    body: z.string().trim().min(1).max(2000),
});

export const getMessagesQuerySchema = z.object({
    limit: z.coerce.number().int().min(1).max(50).default(30),
    before: z.string().uuid().optional(),
});

export const messageSchema = z.object({
    id: z.string().uuid(),
    conversationId: z.string().uuid(),
    senderId: z.string().uuid(),
    body: z.string(),
    readAt: z.iso.datetime().nullable(),
    createdAt: z.iso.datetime(),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type GetMessagesQuery = z.infer<typeof getMessagesQuerySchema>;
export type Message = z.infer<typeof messageSchema>;

/** One row from `GET /api/conversations`. `unreadCount` may arrive as a numeric string. */
export type ConversationSummary = {
    id: string;
    requestId: string;
    productId: string;
    productTitle: string;
    productPrice: number;
    requestType: RequestType;
    requestStatus: RequestStatus;
    buyerId: string;
    sellerId: string;
    updatedAt: string;
    lastMessageId: string | null;
    lastMessageBody: string | null;
    lastMessageSenderId: string | null;
    lastMessageAt: string | null;
    unreadCount: number | string;
    isBuyer: boolean;
    otherParticipantId: string;
    /** Other participant account name (`users.name`) for the authenticated viewer. */
    otherParticipantName: string;
};

/** `GET /api/conversations/:id/messages`. */
export type ConversationMessagesPage = {
    messages: Message[];
    hasMore: boolean;
    nextCursor: string | null;
};

export type ConversationListResponse = ApiResponse<ConversationSummary[]>;
export type ConversationMessagesResponse = ApiResponse<ConversationMessagesPage>;
export type SendMessageResponse = ApiResponse<Message>;
