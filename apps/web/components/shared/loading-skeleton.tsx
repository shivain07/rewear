import { ProductGrid } from "@/components/shared/product-grid";
import { Skeleton } from "@/components/ui/skeleton";

export function LoadingSkeleton() {
    return (
        <div role="status" aria-label="Loading listings">
            <ProductGrid>
                {Array.from({ length: 8 }, (_, index) => (
                    <div key={index} className="grid gap-3">
                        <Skeleton className="aspect-[4/5] w-full rounded-none" />
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-4 w-1/3" />
                    </div>
                ))}
            </ProductGrid>
        </div>
    );
}
