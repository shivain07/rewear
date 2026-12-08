"use client";

import Link from "next/link";
import { useState } from "react";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { PriceDisplay } from "@/components/shared/price-display";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { conditionLabels, listingTypeLabels } from "@/features/products/labels";
import { archiveListing, listMyProducts, updateListingStock } from "@/features/seller/api/seller";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { appRoutes } from "@/lib/api/endpoints";

export function SellerListings() {
    const queryClient = useQueryClient();
    const productsQuery = useInfiniteQuery({
        queryKey: ["seller", "products"],
        queryFn: ({ pageParam }) =>
            listMyProducts({
                status: "all",
                limit: 20,
                ...(pageParam ? { cursor: pageParam } : {}),
            }),
        initialPageParam: undefined as string | undefined,
        getNextPageParam: (lastPage) =>
            lastPage.pagination.hasMore ? (lastPage.pagination.nextCursor ?? undefined) : undefined,
    });
    const refresh = async () => {
        await queryClient.invalidateQueries({ queryKey: ["seller", "products"] });
        await queryClient.invalidateQueries({ queryKey: ["seller", "dashboard"] });
        await queryClient.invalidateQueries({ queryKey: ["products"] });
    };
    const stock = useMutation({
        mutationFn: ({ id, nextStock }: { id: string; nextStock: number }) =>
            updateListingStock(id, { stock: nextStock }),
        onSuccess: refresh,
    });
    const archive = useMutation({
        mutationFn: archiveListing,
        onSuccess: refresh,
    });
    const products = productsQuery.data?.pages.flatMap((page) => page.data) ?? [];

    if (productsQuery.isLoading) {
        return <p className="type-body text-muted-foreground">Loading your listings…</p>;
    }

    if (productsQuery.isError) {
        return (
            <ErrorState
                message={getApiErrorMessage(productsQuery.error, "Unable to load your listings.")}
                onRetry={() => productsQuery.refetch()}
            />
        );
    }

    if (products.length === 0) {
        return (
            <EmptyState
                title="No listings yet"
                description="Create a listing above. It appears in search once it is active."
            />
        );
    }

    return (
        <div className="grid gap-3">
            <ul className="grid gap-3">
                {products.map((product) => (
                    <SellerListingRow
                        key={product.id}
                        productId={product.id}
                        title={product.title}
                        price={product.price}
                        stock={product.stock}
                        status={product.status}
                        meta={[
                            product.category,
                            product.size,
                            product.condition ? conditionLabels[product.condition] : null,
                            product.listingType ? listingTypeLabels[product.listingType] : null,
                        ]
                            .filter(Boolean)
                            .join(" · ")}
                        stockError={
                            stock.isError && stock.variables?.id === product.id
                                ? getApiErrorMessage(stock.error, "Unable to update stock.")
                                : null
                        }
                        archiveError={
                            archive.isError && archive.variables === product.id
                                ? getApiErrorMessage(archive.error, "Unable to archive this listing.")
                                : null
                        }
                        stockPending={stock.isPending && stock.variables?.id === product.id}
                        archivePending={archive.isPending && archive.variables === product.id}
                        onStock={(nextStock) => stock.mutate({ id: product.id, nextStock })}
                        onArchive={() => archive.mutate(product.id)}
                    />
                ))}
            </ul>
            {productsQuery.hasNextPage ? (
                <Button
                    type="button"
                    variant="outline"
                    className="w-fit"
                    disabled={productsQuery.isFetchingNextPage}
                    onClick={() => productsQuery.fetchNextPage()}
                >
                    {productsQuery.isFetchingNextPage ? "Loading…" : "Show more"}
                </Button>
            ) : null}
        </div>
    );
}

function SellerListingRow({
    productId,
    title,
    price,
    stock,
    status,
    meta,
    stockError,
    archiveError,
    stockPending,
    archivePending,
    onStock,
    onArchive,
}: {
    productId: string;
    title: string;
    price: number;
    stock: number;
    status: string;
    meta: string;
    stockError: string | null;
    archiveError: string | null;
    stockPending: boolean;
    archivePending: boolean;
    onStock: (stock: number) => void;
    onArchive: () => void;
}) {
    const [draft, setDraft] = useState(String(stock));
    const [confirmArchive, setConfirmArchive] = useState(false);
    const parsedStock = Number(draft);
    const stockIsValid = Number.isInteger(parsedStock) && parsedStock >= 0;

    return (
        <li className="surface grid gap-3 p-(--space-panel)">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="grid gap-1">
                    {status === "active" ? (
                        <Link
                            href={appRoutes.product(productId)}
                            className="type-body font-medium underline-offset-4 hover:underline"
                        >
                            {title}
                        </Link>
                    ) : (
                        <p className="type-body font-medium">{title}</p>
                    )}
                    <p className="type-body text-muted-foreground">
                        {meta ? `${meta} · ` : ""}
                        {status}
                    </p>
                </div>
                <PriceDisplay amount={price} />
            </div>
            {status !== "archived" ? (
                <form
                    className="flex flex-wrap items-center gap-2"
                    onSubmit={(event) => {
                        event.preventDefault();
                        if (stockIsValid) {
                            onStock(parsedStock);
                        }
                    }}
                >
                    <label className="type-body text-muted-foreground" htmlFor={`stock-${productId}`}>
                        Stock
                    </label>
                    <Input
                        id={`stock-${productId}`}
                        type="number"
                        min={0}
                        step={1}
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        className="w-24"
                    />
                    <Button type="submit" variant="outline" disabled={!stockIsValid || stockPending}>
                        {stockPending ? "Saving…" : "Update stock"}
                    </Button>
                    {confirmArchive ? (
                        <Button type="button" variant="destructive" disabled={archivePending} onClick={onArchive}>
                            {archivePending ? "Archiving…" : "Confirm archive"}
                        </Button>
                    ) : (
                        <Button type="button" variant="ghost" onClick={() => setConfirmArchive(true)}>
                            Archive
                        </Button>
                    )}
                </form>
            ) : null}
            {stockError ? (
                <p role="alert" className="type-body text-destructive">
                    {stockError}
                </p>
            ) : null}
            {archiveError ? (
                <p role="alert" className="type-body text-destructive">
                    {archiveError}
                </p>
            ) : null}
        </li>
    );
}
