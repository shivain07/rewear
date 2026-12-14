import type {
    ConversationListResponse,
    ConversationMessagesResponse,
    GetMessagesQuery,
    SendMessageInput,
    SendMessageResponse,
} from "@rewear/shared/conversations";
import type { ApiResponse } from "@rewear/shared/common";

import { api } from "@/lib/api/axios";
import { conversationApi } from "@/lib/api/endpoints";

export async function listConversations() {
    const response = await api.get<ConversationListResponse>(conversationApi.list);

    return response.data;
}

export async function listMessages(conversationId: string, query: Partial<GetMessagesQuery>) {
    const response = await api.get<ConversationMessagesResponse>(
        conversationApi.messages(conversationId),
        { params: query },
    );

    return response.data;
}

export async function sendMessage(conversationId: string, input: SendMessageInput) {
    const response = await api.post<SendMessageResponse>(
        conversationApi.messages(conversationId),
        input,
    );

    return response.data;
}

export async function markConversationRead(conversationId: string) {
    const response = await api.patch<ApiResponse<{ markedAsRead: number }>>(
        conversationApi.read(conversationId),
    );

    return response.data;
}
