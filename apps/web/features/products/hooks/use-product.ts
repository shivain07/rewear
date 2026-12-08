import { useQuery } from "@tanstack/react-query";

import { getProduct } from "@/features/products/api/products";

export function useProduct(productId: string) {
    return useQuery({
        queryKey: ["products", "detail", productId],
        queryFn: () => getProduct(productId),
    });
}
