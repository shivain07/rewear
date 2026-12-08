import { z } from "zod";

export {
    browseProductsSchema,
    createProductSchema,
    updateProductSchema,
    type BrowseProductsInput,
    type CreateProductInput,
    type UpdateProductInput,
} from "@rewear/shared/products";

export const productIdSchema = z.string().uuid();
