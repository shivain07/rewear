"use client";

import type { Product } from "@rewear/shared/products";
import type { SellerProductsQuery } from "@rewear/shared/sellers";
import Link from "next/link";
import { useState } from "react";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { PriceDisplay } from "@/components/shared/price-display";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { conditionLabels, listingTypeLabels } from "@/features/products/labels";
import { ListingEditForm } from "@/features/seller/components/listing-edit-form";
import { ListingPhotosManager } from "@/features/seller/components/listing-photos-manager";
import { SellerListingThumbnail } from "@/features/seller/components/seller-listing-thumbnail";
import { archiveListing, listMyProducts, updateListingStock } from "@/features/seller/api/seller";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";

const statusFilters: { value: SellerProductsQuery["status"]; label: string }[] = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "archived", label: "Archived" },
];

type ManageDialog =
    | { mode: "photos"; product: Product }
    | { mode: "edit"; product: Product }
    | null;

export function SellerListings() {
    const queryClient = useQueryClient();
    const [statusFilter, setStatusFilter] =
        useState<SellerProductsQuery["status"]>("all");
    const [manageDialog, setManageDialog] = useState<ManageDialog>(null);

    const productsQuery = useInfiniteQuery({
        queryKey: ["seller", "products", statusFilter],
        queryFn: ({ pageParam }) =>
            listMyProducts({
                status: statusFilter,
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

    return (
        <div className="grid gap-4">
            <div className="flex flex-wrap gap-2">
                {statusFilters.map((filter) => (
                    <Button
                        key={filter.value}
                        type="button"
                        size="sm"
                        variant={statusFilter === filter.value ? "default" : "outline"}
                        onClick={() => setStatusFilter(filter.value)}
                    >
                        {filter.label}
                    </Button>
                ))}
            </div>

            {products.length === 0 ? (
                <EmptyState
                    title="No listings in this view"
                    description={
                        statusFilter === "all"
                            ? "Create a listing above. It appears in search once it is active."
                            : `No ${statusFilter === "archived" ? "archived" : "active"} listings yet.`
                    }
                />
            ) : (
                <ul className="grid gap-3">
                    {products.map((product) => (
                        <SellerListingRow
                            key={product.id}
                            product={product}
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
                            onEdit={() => setManageDialog({ mode: "edit", product })}
                            onPhotos={() => setManageDialog({ mode: "photos", product })}
                        />
                    ))}
                </ul>
            )}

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

            <Dialog
                open={manageDialog !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setManageDialog(null);
                    }
                }}
            >
                <DialogContent
                    className={cn(
                        manageDialog?.mode === "edit" ? "sm:max-w-lg" : "sm:max-w-2xl",
                    )}
                >
                    {manageDialog?.mode === "photos" ? (
                        <>
                            <DialogHeader>
                                <DialogTitle>Manage photos</DialogTitle>
                                <DialogDescription>
                                    Up to 8 images per listing. The first photo appears in search.
                                </DialogDescription>
                            </DialogHeader>
                            <ListingPhotosManager
                                productId={manageDialog.product.id}
                                productTitle={manageDialog.product.title}
                            />
                        </>
                    ) : null}
                    {manageDialog?.mode === "edit" ? (
                        <>
                            <DialogHeader>
                                <DialogTitle>Edit listing</DialogTitle>
                                <DialogDescription>
                                    Changes apply to active listings you own.
                                </DialogDescription>
                            </DialogHeader>
                            <ListingEditForm
                                product={manageDialog.product}
                                onSuccess={() => setManageDialog(null)}
                            />
                        </>
                    ) : null}
                </DialogContent>
            </Dialog>
        </div>
    );
}

function SellerListingRow({
    product,
    stockError,
    archiveError,
    stockPending,
    archivePending,
    onStock,
    onArchive,
    onEdit,
    onPhotos,
}: {
    product: Product;
    stockError: string | null;
    archiveError: string | null;
    stockPending: boolean;
    archivePending: boolean;
    onStock: (stock: number) => void;
    onArchive: () => void;
    onEdit: () => void;
    onPhotos: () => void;
}) {
    const [draft, setDraft] = useState(String(product.stock));
    const [confirmArchive, setConfirmArchive] = useState(false);
    const parsedStock = Number(draft);
    const stockIsValid = Number.isInteger(parsedStock) && parsedStock >= 0;
    const meta = [
        product.category,
        product.size,
        product.condition ? conditionLabels[product.condition] : null,
        product.listingType ? listingTypeLabels[product.listingType] : null,
    ]
        .filter(Boolean)
        .join(" · ");

    return (
        <li className="surface grid gap-3 p-(--space-panel)">
            <div className="flex gap-3">
                <SellerListingThumbnail productId={product.id} />
                <div className="grid min-w-0 flex-1 gap-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="grid min-w-0 gap-1">
                            {product.status === "active" ? (
                                <Link
                                    href={appRoutes.product(product.id)}
                                    className="type-body font-medium underline-offset-4 hover:underline"
                                >
                                    {product.title}
                                </Link>
                            ) : (
                                <p className="type-body font-medium">{product.title}</p>
                            )}
                            <p className="type-body text-muted-foreground">
                                {meta ? `${meta} · ` : ""}
                                {product.status}
                            </p>
                        </div>
                        <PriceDisplay amount={product.price} />
                    </div>
                    {product.status !== "archived" ? (
                        <div className="flex flex-wrap gap-2">
                            <Button type="button" variant="outline" size="sm" onClick={onPhotos}>
                                Photos
                            </Button>
                            <Button type="button" variant="outline" size="sm" onClick={onEdit}>
                                Edit
                            </Button>
                        </div>
                    ) : null}
                </div>
            </div>
            {product.status !== "archived" ? (
                <form
                    className="flex flex-wrap items-center gap-2"
                    onSubmit={(event) => {
                        event.preventDefault();
                        if (stockIsValid) {
                            onStock(parsedStock);
                        }
                    }}
                >
                    <label
                        className="type-body text-muted-foreground"
                        htmlFor={`stock-${product.id}`}
                    >
                        Stock
                    </label>
                    <Input
                        id={`stock-${product.id}`}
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
                        <Button
                            type="button"
                            variant="destructive"
                            disabled={archivePending}
                            onClick={onArchive}
                        >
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