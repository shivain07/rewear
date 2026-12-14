import type {
    FavouriteListResponse,
    FavouriteProductIdsResponse,
} from "@rewear/shared/favourites";
import type { ApiResponse } from "@rewear/shared/common";

import { api } from "@/lib/api/axios";
import { favouriteApi } from "@/lib/api/endpoints";

export async function listFavourites() {
    const response = await api.get<FavouriteListResponse>(favouriteApi.list);

    return response.data;
}

export async function listFavouriteIds() {
    const response = await api.get<FavouriteProductIdsResponse>(
        favouriteApi.ids,
    );

    return response.data;
}

export async function addFavourite(productId: string) {
    const response = await api.put<ApiResponse<{ productId: string }>>(
        favouriteApi.byProductId(productId),
    );

    return response.data;
}

export async function removeFavourite(productId: string) {
    const response = await api.delete<ApiResponse<{ productId: string }>>(
        favouriteApi.byProductId(productId),
    );

    return response.data;
}