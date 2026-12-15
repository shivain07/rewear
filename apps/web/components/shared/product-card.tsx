import type { Product } from "@rewear/shared";
import Link from "next/link";

import { ProductCardMedia } from "@/components/shared/product-card-media";
import { PriceDisplay } from "@/components/shared/price-display";
import { conditionLabels } from "@/features/products/labels";
import { appRoutes } from "@/lib/api/endpoints";

export function ProductCard({ product }: { product: Product }) {
    const details = [product.size, product.condition ? conditionLabels[product.condition] : null]
        .filter(Boolean)
        .join(" · ");

    return (
        <article className="group relative min-w-0">
            <ProductCardMedia
                productId={product.id}
                title={product.title}
                listingType={product.listingType}
                images={product.images}
            />
            <div className="grid gap-1 pt-2.5">
                <h2 className="line-clamp-2 min-h-10 text-sm leading-5 font-medium wrap-break-word text-foreground">
                    <Link
                        href={appRoutes.product(product.id)}
                        className="after:absolute after:inset-0 after:z-0 after:content-['']"
                    >
                        {product.title}
                    </Link>
                </h2>
                <PriceDisplay amount={product.price} className="text-sm" />
                <p className="min-h-5 truncate text-xs text-muted-foreground">
                    {details || "\u00A0"}
                </p>
            </div>
        </article>
    );
}
