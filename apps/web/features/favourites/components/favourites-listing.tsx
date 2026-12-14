"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { ProductCard } from "@/components/shared/product-card";
import { ProductGrid } from "@/components/shared/product-grid";
import { buttonVariants } from "@/components/ui/button";
import { listFavourites } from "@/features/favourites/api/favourites";
import { ProductListingSkeleton } from "@/features/products/components/product-listing-skeleton";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";

export function FavouritesListing() {
    const favouritesQuery = useQuery({
        queryKey: ["favourites", "list"],
        queryFn: listFavourites,
    });

    const products = favouritesQuery.data?.data ?? [];

    if (favouritesQuery.isLoading) {
        return <ProductListingSkeleton />;
    }

    if (favouritesQuery.isError) {
        return (
            <ErrorState
                message={getApiErrorMessage(
                    favouritesQuery.error,
                    "Unable to load favourites.",
                )}
                onRetry={() => favouritesQuery.refetch()}
            />
        );
    }

    if (products.length === 0) {
        return (
            <EmptyState
                title="No saved listings yet"
                description="Tap the heart on a listing to save it here for later."
                action={
                    <Link
                        href={appRoutes.home}
                        className={cn(buttonVariants(), "w-fit")}
                    >
                        Browse listings
                    </Link>
                }
            />
        );
    }

    return (
        <ProductGrid>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </ProductGrid>
    );
}