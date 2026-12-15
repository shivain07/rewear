"use client";

import { useQuery } from "@tanstack/react-query";

import { ProductImage } from "@/components/shared/product-image";
import { getProduct } from "@/features/products/api/products";

export function SellerListingThumbnail({ productId }: { productId: string }) {
    const productQuery = useQuery({
        queryKey: ["products", productId],
        queryFn: () => getProduct(productId),
        staleTime: 60_000,
    });

    const image = productQuery.data?.data.images?.[0];

    return (
        <ProductImage
            src={image?.thumbnailUrl ?? image?.imageUrl}
            alt={image?.altText ?? "Listing photo"}
            className="aspect-square size-20 shrink-0 rounded-(--radius-md)"
        />
    );
}