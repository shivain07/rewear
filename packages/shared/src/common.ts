import { z } from "zod";

export const apiErrorSchema = z.object({
    success: z.literal(false),
    message: z.string().optional(),
    code: z.string().optional(),
    errors: z.record(z.string(), z.unknown()).optional(),
});

export type ApiErrorResponse = z.infer<typeof apiErrorSchema>;

export function apiResponseSchema<T extends z.ZodType>(data: T) {
    return z.object({
        success: z.literal(true),
        data,
        message: z.string().optional(),
    });
}

export type ApiResponse<T> = {
    success: true;
    data: T;
    message?: string;
};

export function paginatedResponseSchema<T extends z.ZodType>(item: T) {
    return z.object({
        items: z.array(item),
        nextCursor: z.string().nullable(),
        hasMore: z.boolean(),
    });
}

export type PaginatedResponse<T> = {
    items: T[];
    nextCursor: string | null;
    hasMore: boolean;
};
