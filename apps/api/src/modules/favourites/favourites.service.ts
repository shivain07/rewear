import { and, desc, eq } from "drizzle-orm";

import { db } from "../../infrastructure/database/client.js";
import {
    productFavourites,
    products,
} from "../../infrastructure/database/schema.js";
import { getImagesForProducts } from "../products/products.service.js";

export class FavouriteError extends Error {
    constructor(
        message: string,
        public statusCode: number,
    ) {
        super(message);
        this.name = "FavouriteError";
    }
}

export async function listFavouriteProductIds(userId: string) {
    const rows = await db
        .select({ productId: productFavourites.productId })
        .from(productFavourites)
        .where(eq(productFavourites.userId, userId))
        .orderBy(desc(productFavourites.createdAt));

    return rows.map((row) => row.productId);
}

export async function listFavouriteProducts(userId: string) {
    const rows = await db
        .select({
            id: products.id,
            sellerId: products.sellerId,
            title: products.title,
            description: products.description,
            price: products.price,
            stock: products.stock,
            category: products.category,
            size: products.size,
            condition: products.condition,
            listingType: products.listingType,
            status: products.status,
            createdAt: products.createdAt,
            updatedAt: products.updatedAt,
        })
        .from(productFavourites)
        .innerJoin(products, eq(productFavourites.productId, products.id))
        .where(eq(productFavourites.userId, userId))
        .orderBy(desc(productFavourites.createdAt));

    const imagesByProduct = await getImagesForProducts(
        rows.map((product) => product.id),
    );

    return rows.map((product) => ({
        ...product,
        images: imagesByProduct.get(product.id) ?? [],
    }));
}

export async function addFavourite(userId: string, productId: string) {
    const [product] = await db
        .select({ id: products.id })
        .from(products)
        .where(eq(products.id, productId))
        .limit(1);

    if (!product) {
        throw new FavouriteError("Product not found", 404);
    }

    await db
        .insert(productFavourites)
        .values({ userId, productId })
        .onConflictDoNothing({
            target: [
                productFavourites.userId,
                productFavourites.productId,
            ],
        });

    return { productId };
}

export async function removeFavourite(userId: string, productId: string) {
    const deleted = await db
        .delete(productFavourites)
        .where(
            and(
                eq(productFavourites.userId, userId),
                eq(productFavourites.productId, productId),
            ),
        )
        .returning({ id: productFavourites.id });

    if (deleted.length === 0) {
        throw new FavouriteError("Favourite not found", 404);
    }

    return { productId };
}