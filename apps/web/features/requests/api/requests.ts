import type { ApiResponse } from "@rewear/shared/common";
import type {
    CreateRequestInput,
    CreatedRequestResult,
    ProductRequest,
    RequestListItem,
} from "@rewear/shared/requests";

import { api } from "@/lib/api/axios";
import { requestApi } from "@/lib/api/endpoints";

export async function createRequest(input: CreateRequestInput) {
    const response = await api.post<ApiResponse<CreatedRequestResult>>(
        requestApi.create,
        input,
    );

    return response.data;
}

export async function listReceivedRequests() {
    const response = await api.get<ApiResponse<RequestListItem[]>>(requestApi.received);

    return response.data;
}

export async function acceptRequest(id: string) {
    const response = await api.patch<ApiResponse<ProductRequest>>(requestApi.accept(id));

    return response.data;
}

export async function declineRequest(id: string) {
    const response = await api.patch<ApiResponse<ProductRequest>>(requestApi.decline(id));

    return response.data;
}

export async function listSentRequests(){
    const response = await api.get<ApiResponse<RequestListItem[]>>(requestApi.sent);

    return response.data;
}

export async function cancelRequest(id: string) {
    const response = await api.patch<ApiResponse<ProductRequest>>(requestApi.cancel(id));
    return response.data;
}