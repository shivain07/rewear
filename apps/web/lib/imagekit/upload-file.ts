import { upload } from "@imagekit/javascript";
import type { ProductImageUploadAuth } from "@rewear/shared/images";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function validateListingImageFile(file: File): string | null {
    if (!file.type.startsWith("image/")) {
        return "Choose an image file.";
    }

    if (file.size > MAX_IMAGE_BYTES) {
        return "Each image must be 5 MB or smaller.";
    }

    return null;
}

/**
 * Upload a file to ImageKit using server-issued authentication parameters.
 */
export async function uploadFileWithImageKitAuth(
    file: File,
    auth: ProductImageUploadAuth,
): Promise<string> {
    const validationError = validateListingImageFile(file);

    if (validationError) {
        throw new Error(validationError);
    }

    const result = await upload({
        file,
        fileName: file.name,
        folder: auth.folder,
        publicKey: auth.publicKey,
        token: auth.token,
        signature: auth.signature,
        expire: auth.expire,
    });

    if (!result.fileId) {
        throw new Error("Image upload did not return a file id.");
    }

    return result.fileId;
}