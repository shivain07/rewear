import { z } from "zod";

export const attachProductImageSchema = z.object({
    fileId: z.string().trim().min(1).max(255),

    altText: z.string().trim().max(255).nullable().optional(),

    position: z.number().int().min(0).max(7).default(0),
});

export type AttachProductImageInput = z.infer<
    typeof attachProductImageSchema
>;

/** `POST /api/products/:id/images/upload-auth` — client upload to ImageKit. */
export const productImageUploadAuthSchema = z.object({
    token: z.string(),
    expire: z.number(),
    signature: z.string(),
    publicKey: z.string(),
    folder: z.string(),
});

export type ProductImageUploadAuth = z.infer<
    typeof productImageUploadAuthSchema
>;
