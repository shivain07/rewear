"use client";

import { useState, type ReactNode } from "react";
import type { ListingType, ProductImage as ProductPhoto } from "@rewear/shared";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { ListingTypeBadge } from "@/components/shared/listing-type-badge";
import { ProductImage } from "@/components/shared/product-image";
import { ProductFavouriteControl } from "@/features/favourites/components/product-favourite-control";
import { cn } from "@/lib/utils";

export function ProductCardMedia({
    productId,
    title,
    listingType,
    images,
}: {
    productId: string;
    title: string;
    listingType?: ListingType | null;
    images?: ProductPhoto[];
}) {
    const photos = [...(images ?? [])].sort((a, b) => a.position - b.position);
    const [index, setIndex] = useState(0);
    const photo = photos[index] ?? photos[0];
    const hasMultiple = photos.length > 1;

    function showPhoto(delta: number) {
        setIndex((current) => (current + delta + photos.length) % photos.length);
    }

    return (
        <div className="relative">
            <ProductImage
                src={photo?.thumbnailUrl || photo?.imageUrl}
                alt={photo?.altText ?? title}
                className="transition-[transform,box-shadow] duration-200 [@media(hover:hover)]:group-hover:scale-[1.02] [@media(hover:hover)]:group-hover:shadow-[0_10px_22px_-16px_rgba(0,0,0,0.55)]"
            />
            {listingType ? (
                <div className="pointer-events-none absolute top-2 left-2 z-10">
                    <ListingTypeBadge type={listingType} />
                </div>
            ) : null}
            <div className="absolute top-2 right-2 z-10">
                <ProductFavouriteControl productId={productId} tone="overlay" />
            </div>
            {hasMultiple ? (
                <>
                    <PhotoNavButton
                        label="Previous photo"
                        className="left-1.5"
                        onClick={() => showPhoto(-1)}
                    >
                        <ChevronLeft className="size-4" aria-hidden />
                    </PhotoNavButton>
                    <PhotoNavButton
                        label="Next photo"
                        className="right-1.5"
                        onClick={() => showPhoto(1)}
                    >
                        <ChevronRight className="size-4" aria-hidden />
                    </PhotoNavButton>
                </>
            ) : null}
        </div>
    );
}

function PhotoNavButton({
    label,
    className,
    onClick,
    children,
}: {
    label: string;
    className?: string;
    onClick: () => void;
    children: ReactNode;
}) {
    return (
        <button
            type="button"
            aria-label={label}
            onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onClick();
            }}
            className={cn(
                "absolute top-1/2 z-20 flex size-7 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-foreground opacity-0 shadow-sm transition-opacity duration-200 pointer-events-none",
                "[@media(hover:hover)]:group-hover:pointer-events-auto [@media(hover:hover)]:group-hover:opacity-100",
                "focus-visible:pointer-events-auto focus-visible:opacity-100",
                className,
            )}
        >
            {children}
        </button>
    );
}
