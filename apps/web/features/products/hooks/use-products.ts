import { useInfiniteQuery } from "@tanstack/react-query";
import type { BrowseProductsInput } from "@rewear/shared/products";

import { listProducts } from "@/features/products/api/products";

export function useProducts(filters: BrowseProductsInput | null) {
    return useInfiniteQuery({
        queryKey: ["products", filters],
        enabled: filters !== null,
        queryFn: ({ pageParam }) => {
            if (!filters) {
                throw new Error("Missing product filters");
            }

            return listProducts({
                ...filters,
                cursor: pageParam,
            });
        },
        initialPageParam: undefined as string | undefined,
        getNextPageParam: (lastPage) =>
            lastPage.pagination.hasMore
                ? (lastPage.pagination.nextCursor ?? undefined)
                : undefined,
    });
}
