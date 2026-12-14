import { z } from "zod";

import type { ApiResponse } from "./common.js";

export const productConditionSchema = z.enum([
    "new",
    "like_new",
    "good",
    "fair",
]);

export const listingTypeSchema = z.enum(["sale", "rent"]);

export const createProductSchema = z.object({
    title: z.string().trim().min(3).max(200),

    description: z.string().trim().max(5000).nullable().optional(),

    // Whole rupees only. No decimal values.
    price: z.number().int().positive(),

    stock: z.number().int().min(0).default(1),

    category: z.string().trim().min(1).max(80),

    size: z.string().trim().max(30).nullable().optional(),

    condition: productConditionSchema,

    listingType: listingTypeSchema,
});

export const updateProductSchema = createProductSchema
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: "At least one field must be provided",
        },
    );

export const browseProductsSchema = z.object({
    category: z.string().trim().min(1).max(80).optional(),

    size: z.string().trim().min(1).max(30).optional(),

    condition: productConditionSchema.optional(),

    listingType: listingTypeSchema.optional(),

    minPrice: z.coerce.number().int().min(1).optional(),

    maxPrice: z.coerce.number().int().min(1).optional(),

    limit: z.coerce.number().int().min(1).max(50).default(20),

    cursor: z.string().min(1).optional(),
    q: z.string().trim().min(1).max(100).optional(),
    sort: z
        .enum(["newest", "price_asc", "price_desc"])
        .default("newest"),

}).refine(
    (data) =>
        data.minPrice === undefined ||
        data.maxPrice === undefined ||
        data.minPrice <= data.maxPrice,
    {
        message: "minPrice cannot be greater than maxPrice",
        path: ["minPrice"],
    },
);

export const productImageSchema = z.object({
    id: z.string().uuid(),
    imageUrl: z.string(),
    thumbnailUrl: z.string(),
    detailUrl: z.string(),
    altText: z.string().nullable(),
    position: z.number().int(),
});

export const productSchema = z.object({
    id: z.string().uuid(),
    sellerId: z.string().uuid().nullable(),
    title: z.string(),
    description: z.string().nullable(),
    price: z.number().int(),
    stock: z.number().int(),
    category: z.string().nullable(),
    size: z.string().nullable(),
    condition: productConditionSchema.nullable(),
    listingType: listingTypeSchema.nullable(),
    status: z.string(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
    images: z.array(productImageSchema).optional(),
});

export type ProductCondition = z.infer<typeof productConditionSchema>;
export type ListingType = z.infer<typeof listingTypeSchema>;
export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type BrowseProductsInput = z.infer<typeof browseProductsSchema>;
export type ProductImage = z.infer<typeof productImageSchema>;
export type Product = z.infer<typeof productSchema>;

/** Matches `GET /api/products`: items in `data`, cursor page in `pagination`. */
export type ProductListPagination = {
    limit: number;
    hasMore: boolean;
    nextCursor: string | null;
};

export type ProductListResponse = ApiResponse<Product[]> & {
    pagination: ProductListPagination;
};

/** Matches `GET /api/products/:id`. */
export type ProductDetailResponse = ApiResponse<Product>;
