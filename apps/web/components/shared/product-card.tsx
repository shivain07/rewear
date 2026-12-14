import type { Product } from "@rewear/shared";
import Link from "next/link";

import { ProductFavouriteControl } from "@/features/favourites/components/product-favourite-control";
import { PriceDisplay } from "@/components/shared/price-display";
import { ProductImage } from "@/components/shared/product-image";
import { conditionLabels, listingTypeLabels } from "@/features/products/labels";
import { appRoutes } from "@/lib/api/endpoints";

export function ProductCard({ product }: { product: Product }) {
    const image = product.images?.[0];
    const meta = [
        product.size,
        product.condition ? conditionLabels[product.condition] : null,
        product.listingType ? listingTypeLabels[product.listingType] : null,
    ]
        .filter(Boolean)
        .join(" · ");

    return (
        <article className="group relative grid gap-2">
            <ProductImage
                src={image?.thumbnailUrl || image?.imageUrl}
                alt={image?.altText ?? product.title}
            />
            <div className="absolute top-2 right-2 z-10">
                <ProductFavouriteControl productId={product.id} />
            </div>
            <div className="grid gap-1">
                <div className="flex items-start justify-between gap-2">
                    <h2 className="type-body line-clamp-2 font-medium">
                        <Link
                            href={appRoutes.product(product.id)}
                            className="after:absolute after:inset-0 after:content-['']"
                        >
                            {product.title}
                        </Link>
                    </h2>
                    <PriceDisplay amount={product.price} />
                </div>
                {meta ? <p className="type-body text-muted-foreground">{meta}</p> : null}
            </div>
        </article>
    );
}
