import type { ProductImageUploadAuth } from "@rewear/shared/images";

import {
    attachProductImage,
    getProductImageUploadAuth,
} from "@/features/seller/api/seller";
import { uploadFileWithImageKitAuth } from "@/lib/imagekit/upload-file";

export const MAX_LISTING_IMAGES = 8;

export async function uploadAndAttachListingImage(
    productId: string,
    file: File,
    position: number,
    auth?: ProductImageUploadAuth,
) {
    const uploadAuth = auth ?? (await getProductImageUploadAuth(productId)).data;
    const fileId = await uploadFileWithImageKitAuth(file, uploadAuth);

    return attachProductImage(productId, {
        fileId,
        position,
        altText: null,
    });
}