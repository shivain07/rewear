import axios from "axios";

import type { ApiErrorResponse } from "@rewear/shared/common";

export function isApiStatus(error: unknown, status: number) {
    return axios.isAxiosError(error) && error.response?.status === status;
}

export function getApiErrorMessage(error: unknown, fallback: string) {
    if (!axios.isAxiosError<ApiErrorResponse>(error)) {
        return fallback;
    }

    const message = error.response?.data?.message;

    return typeof message === "string" && message.length > 0
        ? message
        : fallback;
}

export function getApiErrorCode(error: unknown) {
    if (!axios.isAxiosError<ApiErrorResponse>(error)) {
        return null;
    }

    const code = error.response?.data?.code;

    return typeof code === "string" && code.length > 0 ? code : null;
}
