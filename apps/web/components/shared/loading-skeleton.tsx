import { ProductGrid } from "@/components/shared/product-grid";
import { Skeleton } from "@/components/ui/skeleton";

export function LoadingSkeleton() {
    return (
        <div role="status" aria-label="Loading listings">
            <ProductGrid>
                {Array.from({ length: 8 }, (_, index) => (
                    <div key={index} className="min-w-0">
                        <Skeleton className="aspect-[4/5] w-full rounded-[10px]" />
                        <div className="grid gap-2 pt-2.5">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-4 w-1/3" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    </div>
                ))}
            </ProductGrid>
        </div>
    );
}
