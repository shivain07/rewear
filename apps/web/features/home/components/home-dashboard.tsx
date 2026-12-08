"use client";

import Link from "next/link";
import { browseProductsSchema } from "@rewear/shared/products";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { ProductCard } from "@/components/shared/product-card";
import { ProductGrid } from "@/components/shared/product-grid";
import { buttonVariants } from "@/components/ui/button";
import { roleLabels } from "@/features/auth/labels";
import { ProductListingSkeleton } from "@/features/products/components/product-listing-skeleton";
import { useProducts } from "@/features/products/hooks/use-products";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";

const previewFilters = browseProductsSchema.parse({ limit: 8 });

function formatJoined(value: string) {
    return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(value));
}

export function HomeDashboard() {
    const user = useAuthStore((state) => state.user);
    const productsQuery = useProducts(previewFilters);
    const products = productsQuery.data?.pages[0]?.data ?? [];

    if (!user) {
        return null;
    }

    return (
        <div className="page py-(--space-page)">
            <h1 className="type-title">Hello, {user.name}</h1>
            <p className="type-body mt-2 max-w-xl text-muted-foreground">
                A few recent listings, plus the details on your account.
            </p>

            <section className="surface mt-8 grid gap-4 p-(--space-panel) sm:grid-cols-3">
                <div>
                    <p className="type-body text-muted-foreground">Email</p>
                    <p className="type-body mt-1 font-medium">{user.email}</p>
                </div>
                <div>
                    <p className="type-body text-muted-foreground">Account</p>
                    <p className="type-body mt-1 font-medium">{roleLabels[user.role]}</p>
                </div>
                <div>
                    <p className="type-body text-muted-foreground">Joined</p>
                    <p className="type-body mt-1 font-medium">{formatJoined(user.createdAt)}</p>
                </div>
            </section>

            <section className="mt-10">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h2 className="type-panel-title">Recent listings</h2>
                        <p className="type-body mt-2 text-muted-foreground">
                            Newest active pieces. Open search to filter them.
                        </p>
                    </div>
                    <Link
                        href={appRoutes.search}
                        className={cn(buttonVariants({ variant: "outline" }))}
                    >
                        Search listings
                    </Link>
                </div>

                {productsQuery.isLoading ? <ProductListingSkeleton /> : null}
                {productsQuery.isError ? (
                    <ErrorState
                        message={getApiErrorMessage(productsQuery.error, "Unable to load listings.")}
                        onRetry={() => productsQuery.refetch()}
                    />
                ) : null}
                {productsQuery.isSuccess && products.length === 0 ? (
                    <EmptyState
                        title="No listings yet"
                        description="When sellers add clothes or shoes, the newest ones will show here."
                    />
                ) : null}
                {products.length > 0 ? (
                    <ProductGrid>
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </ProductGrid>
                ) : null}
            </section>
        </div>
    );
}
