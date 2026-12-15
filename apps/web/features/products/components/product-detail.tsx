"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { ErrorState } from "@/components/shared/error-state";
import { PriceDisplay } from "@/components/shared/price-display";
import { ProductGallery } from "@/components/shared/product-gallery";
import { SellerInfo } from "@/components/shared/seller-info";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductFavouriteControl } from "@/features/favourites/components/product-favourite-control";
import { StartConversation } from "@/features/products/components/start-conversation";
import { useProduct } from "@/features/products/hooks/use-product";
import { conditionLabels, listingTypeLabels } from "@/features/products/labels";
import { getPublicSeller } from "@/features/seller/api/seller";
import { getApiErrorMessage, isApiStatus } from "@/lib/api/error-message";
import { appRoutes } from "@/lib/api/endpoints";
import { marketplaceCategories } from "@/lib/constants/marketplace";

export function ProductBackButton() {
    const router = useRouter();

    return (
        <Button
            type="button"
            variant="ghost"
            size="sm"
            className="mb-4 md:hidden"
            onClick={() => {
                if (window.history.length > 1) {
                    router.back();
                } else {
                    router.push(appRoutes.search);
                }
            }}
        >
            <ArrowLeft aria-hidden />
            Back
        </Button>
    );
}

export function ProductDetail({ productId }: { productId: string }) {
    const productQuery = useProduct(productId);
    const product = productQuery.data?.data;
    const sellerQuery = useQuery({
        queryKey: ["sellers", "public", product?.sellerId],
        enabled: Boolean(product?.sellerId),
        queryFn: () => getPublicSeller(product?.sellerId ?? ""),
        retry: (failureCount, error) => !isApiStatus(error, 404) && failureCount < 2,
    });

    if (productQuery.isLoading) {
        return (
            <div className="grid gap-8 lg:grid-cols-2" role="status" aria-label="Loading listing">
                <Skeleton className="aspect-[4/5] w-full rounded-[10px]" />
                <div className="grid content-start gap-3">
                    <Skeleton className="h-8 w-2/3" />
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-24 w-full" />
                </div>
            </div>
        );
    }

    if (productQuery.isError || !product) {
        return (
            <ErrorState
                message={getApiErrorMessage(productQuery.error, "Unable to load this listing.")}
                onRetry={() => productQuery.refetch()}
            />
        );
    }

    const category = marketplaceCategories.find((item) => item.query === product.category);
    const seller = sellerQuery.data?.data;
    const sellerMeta = [seller?.shopName, seller?.location].filter(Boolean).join(" · ");
    const facts = [
        product.category
            ? {
                  label: "Category",
                  value: category ? (
                      <Link href={appRoutes.category(category.slug)} className="underline-offset-4 hover:underline">
                          {category.label}
                      </Link>
                  ) : (
                      product.category
                  ),
              }
            : null,
        product.size ? { label: "Size", value: product.size } : null,
        product.condition
            ? { label: "Condition", value: conditionLabels[product.condition] }
            : null,
        product.listingType
            ? { label: "Listing", value: listingTypeLabels[product.listingType] }
            : null,
        { label: "Available", value: product.stock > 0 ? String(product.stock) : "Out of stock" },
    ].filter((fact) => fact !== null);

    return (
        <>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
                <ProductGallery
                    images={(product.images ?? []).map((image) => ({
                        id: image.id,
                        src: image.detailUrl || image.imageUrl,
                        alt: image.altText ?? product.title,
                    }))}
                />
                <div className="grid gap-8">
                    <div className="grid gap-3">
                        {product.listingType ? (
                            <p className="type-body text-muted-foreground">
                                {listingTypeLabels[product.listingType]}
                            </p>
                        ) : null}
                        <div className="flex items-start justify-between gap-3">
                            <h1 className="type-title">{product.title}</h1>
                            <ProductFavouriteControl productId={product.id} />
                        </div>
                        <PriceDisplay amount={product.price} />
                        {product.description ? (
                            <p className="type-body max-w-xl whitespace-pre-wrap text-muted-foreground">
                                {product.description}
                            </p>
                        ) : null}
                    </div>
                    <dl className="grid grid-cols-2 gap-4">
                        {facts.map((fact) => (
                            <div key={fact.label}>
                                <dt className="type-body text-muted-foreground">{fact.label}</dt>
                                <dd className="type-body mt-1 font-medium">{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <SellerInfo
                        name={seller?.name ?? (sellerQuery.isLoading ? "Loading seller…" : "Seller")}
                        meta={
                            sellerMeta ||
                            (sellerQuery.isError ? "Seller profile is not available." : undefined)
                        }
                    />
                    {seller?.bio ? (
                        <p className="type-body text-muted-foreground">{seller.bio}</p>
                    ) : null}
                    <StartConversation
                        productId={product.id}
                        sellerId={product.sellerId}
                        listingType={product.listingType}
                        stock={product.stock}
                    />
                </div>
            </div>
        </>
    );
}
