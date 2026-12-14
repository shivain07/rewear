import { z } from "zod";

export {
    attachProductImageSchema,
    type AttachProductImageInput,
} from "@rewear/shared/images";

export const productImageParamsSchema = z.object({
    id: z.string().uuid(),
});

export const deleteProductImageParamsSchema = z.object({
    id: z.string().uuid(),
    imageId: z.string().uuid(),
});
