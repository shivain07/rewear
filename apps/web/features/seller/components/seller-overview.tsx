"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { PriceDisplay } from "@/components/shared/price-display";
import { buttonVariants } from "@/components/ui/button";
import { listingTypeLabels } from "@/features/products/labels";
import { listReceivedRequests } from "@/features/requests/api/requests";
import { ReceivedRequests } from "@/features/requests/components/received-requests";
import { SellerListingThumbnail } from "@/features/seller/components/seller-listing-thumbnail";
import { useSellerShop } from "@/features/seller/components/seller-frame";
import { getSellerDashboard, listMyProducts } from "@/features/seller/api/seller";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";

const dashboardLabels = [
    ["totalProducts", "Total listings"],
    ["activeProducts", "Active listings"],
    ["outOfStockProducts", "Out of stock"],
    ["archivedProducts", "Archived"],
    ["totalStock", "Pieces in stock"],
] as const;

export function SellerOverview() {
    const profile = useSellerShop();
    const dashboardQuery = useQuery({
        queryKey: ["seller", "dashboard"],
        queryFn: getSellerDashboard,
    });
    const listingsQuery = useQuery({
        queryKey: ["seller", "products", "recent"],
        queryFn: () => listMyProducts({ status: "all", limit: 4 }),
    });
    const requestsQuery = useQuery({
        queryKey: ["requests", "received"],
        queryFn: listReceivedRequests,
        refetchInterval: 15_000,
    });
    const stats = dashboardQuery.data?.data;
    const listings = listingsQuery.data?.data ?? [];
    const hasRequests = (requestsQuery.data?.data.length ?? 0) > 0;

    return (
        <div className="grid gap-8">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div className="grid gap-2">
                    <p className="type-body text-muted-foreground">Seller workspace</p>
                    <h1 className="type-title">{profile.shopName}</h1>
                    <p className="type-body max-w-xl text-muted-foreground">
                        Listings, stock, and buyer requests for your shop.
                    </p>
                </div>
                <Link
                    href={appRoutes.sellNew}
                    className={cn(buttonVariants(), "hidden lg:inline-flex")}
                >
                    <Plus />
                    Create listing
                </Link>
            </header>

            <section className="grid gap-3" aria-labelledby="seller-stats-heading">
                <h2 id="seller-stats-heading" className="type-panel-title">
                    Overview
                </h2>
                {dashboardQuery.isLoading ? (
                    <p className="type-body text-muted-foreground">Loading overview…</p>
                ) : null}
                {dashboardQuery.isError ? (
                    <ErrorState
                        message={getApiErrorMessage(dashboardQuery.error, "Unable to load the overview.")}
                        onRetry={() => dashboardQuery.refetch()}
                    />
                ) : null}
                {stats ? (
                    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-5">
                        {dashboardLabels.map(([key, label]) => (
                            <div
                                key={key}
                                className="surface flex min-h-[5.75rem] flex-col justify-between p-4"
                            >
                                <dt className="type-body text-muted-foreground">{label}</dt>
                                <dd className="type-title mt-3 tabular-nums">{stats[key]}</dd>
                            </div>
                        ))}
                    </dl>
                ) : null}
            </section>

            <section className="grid gap-3" aria-labelledby="recent-listings-heading">
                <div className="flex items-end justify-between gap-3">
                    <h2 id="recent-listings-heading" className="type-panel-title">
                        Recent listings
                    </h2>
                    <Link
                        href={appRoutes.sellListings}
                        className="type-body text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                        View all
                    </Link>
                </div>
                {listingsQuery.isLoading ? (
                    <p className="type-body text-muted-foreground">Loading your listings…</p>
                ) : null}
                {listingsQuery.isError ? (
                    <ErrorState
                        message={getApiErrorMessage(listingsQuery.error, "Unable to load your listings.")}
                        onRetry={() => listingsQuery.refetch()}
                    />
                ) : null}
                {listingsQuery.isSuccess && listings.length === 0 ? (
                    <EmptyState
                        title="No listings yet"
                        description="Create a listing to publish it in search once it is active."
                        action={
                            <Link href={appRoutes.sellNew} className={buttonVariants()}>
                                Create listing
                            </Link>
                        }
                    />
                ) : null}
                {listings.length > 0 ? (
                    <ul className="grid gap-3">
                        {listings.map((product) => (
                            <li key={product.id} className="surface flex items-center gap-3 p-3">
                                <SellerListingThumbnail productId={product.id} />
                                <div className="grid min-w-0 flex-1 gap-1">
                                    {product.status === "active" ? (
                                        <Link
                                            href={appRoutes.product(product.id)}
                                            className="truncate text-sm font-medium underline-offset-4 hover:underline"
                                        >
                                            {product.title}
                                        </Link>
                                    ) : (
                                        <p className="truncate text-sm font-medium">{product.title}</p>
                                    )}
                                    <p className="type-body text-muted-foreground">
                                        {product.listingType
                                            ? listingTypeLabels[product.listingType]
                                            : "Listing"}
                                        {" · "}
                                        {product.status}
                                    </p>
                                </div>
                                <PriceDisplay amount={product.price} className="shrink-0 text-sm" />
                            </li>
                        ))}
                    </ul>
                ) : null}
            </section>

            <section className="grid gap-3" aria-labelledby="recent-requests-heading">
                <div className="flex items-end justify-between gap-3">
                    <div className="grid gap-1">
                        <h2 id="recent-requests-heading" className="type-panel-title">
                            Recent buyer requests
                        </h2>
                        <p className="type-body text-muted-foreground">
                            Accept a request to keep the conversation open. Decline closes messaging
                            for that request.
                        </p>
                    </div>
                    {hasRequests ? (
                        <Link
                            href={appRoutes.sellRequests}
                            className="type-body shrink-0 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                        >
                            View all
                        </Link>
                    ) : null}
                </div>
                <ReceivedRequests limit={3} />
            </section>
        </div>
    );
}
