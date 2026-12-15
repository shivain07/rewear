import { Suspense } from "react";

import { ProductListing } from "@/features/products/components/product-listing";
import { ProductListingSkeleton } from "@/features/products/components/product-listing-skeleton";

export default function SearchPage() {
    return (
        <section className="page pt-5 pb-10 md:pt-7 md:pb-14">
            <Suspense fallback={<ProductListingSkeleton />}>
                <ProductListing />
            </Suspense>
        </section>
    );
}
