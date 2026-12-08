"use client";

import { useSearchParams } from "next/navigation";
import { browseProductsSchema } from "@rewear/shared/products";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { ProductCard } from "@/components/shared/product-card";
import { ProductGrid } from "@/components/shared/product-grid";
import { Button } from "@/components/ui/button";
import { ProductFilters, filtersFromSearchParams } from "@/features/products/components/product-filters";
import { ProductListingSkeleton } from "@/features/products/components/product-listing-skeleton";
import { useProducts } from "@/features/products/hooks/use-products";
import { getApiErrorMessage } from "@/lib/api/error-message";

export function ProductListing() {
    const searchParams = useSearchParams();
    const parsed = filtersFromSearchParams(searchParams);
    const filters = parsed.success ? parsed.data : null;
    const productsQuery = useProducts(filters);
    const products = productsQuery.data?.pages.flatMap((page) => page.data) ?? [];
    const hasFilters = searchParams.size > 0;

    return (
        <div>
            <ProductFilters applied={filters ?? browseProductsSchema.parse({})} />
            {!parsed.success ? (
                <p role="alert" className="type-body mb-8 text-destructive">
                    These filters are not valid.
                </p>
            ) : null}
            {productsQuery.isLoading ? <ProductListingSkeleton /> : null}
            {productsQuery.isError ? (
                <ErrorState
                    message={getApiErrorMessage(productsQuery.error, "Unable to load listings.")}
                    onRetry={() => productsQuery.refetch()}
                />
            ) : null}
            {productsQuery.isSuccess && products.length === 0 ? (
                <EmptyState
                    title={hasFilters ? "No listings match" : "No listings yet"}
                    description={
                        hasFilters
                            ? "Try another size, price, or category."
                            : "New clothes and shoes will show up here."
                    }
                />
            ) : null}
            {products.length > 0 ? (
                <ProductGrid>
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </ProductGrid>
            ) : null}
            {productsQuery.hasNextPage ? (
                <div className="mt-8 flex justify-center">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={productsQuery.isFetchingNextPage}
                        onClick={() => productsQuery.fetchNextPage()}
                    >
                        {productsQuery.isFetchingNextPage ? "Loading…" : "Show more"}
                    </Button>
                </div>
            ) : null}
        </div>
    );
}
