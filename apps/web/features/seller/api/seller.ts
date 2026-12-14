import type { ApiResponse } from "@rewear/shared/common";
import type {
    AttachProductImageInput,
    ProductImageUploadAuth,
} from "@rewear/shared/images";
import type {
    CreateProductInput,
    Product,
    UpdateProductInput,
} from "@rewear/shared/products";
import type {
    CreateSellerProfileInput,
    PublicSellerProfile,
    SellerDashboard,
    SellerProductListResponse,
    SellerProductsQuery,
    SellerProfile,
    UpdateSellerProfileInput,
    UpdateStockInput,
} from "@rewear/shared/sellers";

import { api } from "@/lib/api/axios";
import { productApi, sellerApi } from "@/lib/api/endpoints";

export async function getPublicSeller(sellerId: string) {
    const response = await api.get<ApiResponse<PublicSellerProfile>>(sellerApi.byId(sellerId));

    return response.data;
}

export async function getMySellerProfile() {
    const response = await api.get<ApiResponse<SellerProfile>>(sellerApi.me);

    return response.data;
}

export async function createSellerProfile(input: CreateSellerProfileInput) {
    const response = await api.post<ApiResponse<SellerProfile>>(sellerApi.profile, input);

    return response.data;
}

export async function updateSellerProfile(input: UpdateSellerProfileInput) {
    const response = await api.patch<ApiResponse<SellerProfile>>(sellerApi.me, input);

    return response.data;
}

export async function getSellerDashboard() {
    const response = await api.get<ApiResponse<SellerDashboard>>(sellerApi.dashboard);

    return response.data;
}

export async function listMyProducts(query: Partial<SellerProductsQuery>) {
    const response = await api.get<SellerProductListResponse>(sellerApi.myProducts, {
        params: query,
    });

    return response.data;
}

export async function createListing(input: CreateProductInput) {
    const response = await api.post<ApiResponse<Product>>(productApi.list, input);

    return response.data;
}

export async function updateListing(id: string, input: UpdateProductInput) {
    const response = await api.patch<ApiResponse<Product>>(productApi.byId(id), input);

    return response.data;
}

export type ProductImageRecord = {
    id: string;
    productId: string;
    imageKitFileId: string | null;
    imageUrl: string;
    altText: string | null;
    position: number;
    createdAt: string;
};

export async function getProductImageUploadAuth(productId: string) {
    const response = await api.post<ApiResponse<ProductImageUploadAuth>>(
        productApi.uploadAuth(productId),
    );

    return response.data;
}

export async function attachProductImage(
    productId: string,
    input: AttachProductImageInput,
) {
    const response = await api.post<ApiResponse<ProductImageRecord>>(
        productApi.images(productId),
        input,
    );

    return response.data;
}

export async function removeProductImage(productId: string, imageId: string) {
    const response = await api.delete<ApiResponse<{ id: string }>>(
        productApi.image(productId, imageId),
    );

    return response.data;
}

export async function updateListingStock(id: string, input: UpdateStockInput) {
    const response = await api.patch<ApiResponse<Product>>(sellerApi.productStock(id), input);

    return response.data;
}

export async function archiveListing(id: string) {
    const response = await api.delete<ApiResponse<Product>>(productApi.byId(id));

    return response.data;
}
