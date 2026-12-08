import type {
    BrowseProductsInput,
    ProductDetailResponse,
    ProductListResponse,
} from "@rewear/shared/products";

import { api } from "@/lib/api/axios";
import { productApi } from "@/lib/api/endpoints";

export async function listProducts(input: BrowseProductsInput) {
    const response = await api.get<ProductListResponse>(productApi.list, {
        params: input,
    });

    return response.data;
}

export async function getProduct(id: string) {
    const response = await api.get<ProductDetailResponse>(productApi.byId(id));

    return response.data;
}
