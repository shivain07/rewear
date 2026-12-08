import { z } from "zod";

import type { ApiResponse } from "./common.js";
import type { Product, ProductListPagination } from "./products.js";

export const createSellerProfileSchema = z.object({
    shopName: z.string()
        .trim()
        .min(3, "Shop name must have at least 3 characters")
        .max(100),

    bio: z.string()
        .trim()
        .max(500)
        .nullable()
        .optional(),

    location: z.string()
        .trim()
        .max(150)
        .nullable()
        .optional(),
});

export const updateSellerProfileSchema = z.object({
    shopName: z.string()
        .trim()
        .min(3)
        .max(100)
        .optional(),

    bio: z.string()
        .trim()
        .max(500)
        .nullable()
        .optional(),

    location: z.string()
        .trim()
        .max(150)
        .nullable()
        .optional(),
}).refine(
    (data) => Object.keys(data).length > 0,
    {
        message: "At least one field must be provided",
    },
);

export const sellerProductsQuerySchema = z.object({
    status: z.enum(["all", "active", "archived"]).default("all"),
    limit: z.coerce.number().int().min(1).max(50).default(20),
    cursor: z.string().optional(),
});

export const updateStockSchema = z.object({
    stock: z.number().int().min(0),
});

export const sellerProfileSchema = z.object({
    userId: z.string().uuid(),
    shopName: z.string(),
    bio: z.string().nullable(),
    location: z.string().nullable(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
});

export const publicSellerProfileSchema = z.object({
    userId: z.string().uuid(),
    name: z.string(),
    shopName: z.string(),
    bio: z.string().nullable(),
    location: z.string().nullable(),
    createdAt: z.iso.datetime(),
});

export type CreateSellerProfileInput = z.infer<
    typeof createSellerProfileSchema
>;
export type UpdateSellerProfileInput = z.infer<
    typeof updateSellerProfileSchema
>;
export type SellerProductsQuery = z.infer<
    typeof sellerProductsQuerySchema
>;
export type UpdateStockInput = z.infer<typeof updateStockSchema>;
export type SellerProfile = z.infer<typeof sellerProfileSchema>;
export type PublicSellerProfile = z.infer<typeof publicSellerProfileSchema>;

/** `GET /api/sellers/me/dashboard`. */
export type SellerDashboard = {
    totalProducts: number;
    activeProducts: number;
    outOfStockProducts: number;
    archivedProducts: number;
    totalStock: number;
};

/** `GET /api/sellers/me/products`. Items are product rows and may omit images. */
export type SellerProductListResponse = ApiResponse<Product[]> & {
    pagination: ProductListPagination;
};
