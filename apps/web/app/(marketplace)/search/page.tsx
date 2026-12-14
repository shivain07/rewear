import { Suspense } from "react";

import { PageSection } from "@/components/layout/page-section";
import { ProductListing } from "@/features/products/components/product-listing";
import { ProductListingSkeleton } from "@/features/products/components/product-listing-skeleton";

export default function SearchPage() {
    return (
        <PageSection
            title="Search listings"
            description="Find clothes and shoes for sale or rent. Filters stay in the address bar."
        >
            <Suspense fallback={<ProductListingSkeleton />}>
                <ProductListing />
            </Suspense>
        </PageSection>
    );
}
