"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";

import { FormAlert } from "@/components/shared/form-alert";
import { ProductImage } from "@/components/shared/product-image";
import { Button } from "@/components/ui/button";
import { getProduct } from "@/features/products/api/products";
import { getProductImageUploadAuth, removeProductImage } from "@/features/seller/api/seller";
import {
    MAX_LISTING_IMAGES,
    uploadAndAttachListingImage,
} from "@/features/seller/lib/upload-listing-image";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { validateListingImageFile } from "@/lib/imagekit/upload-file";

type ListingPhotosManagerProps = {
    productId: string;
    productTitle?: string;
    onDone?: () => void;
};

export function ListingPhotosManager({
    productId,
    productTitle,
    onDone,
}: ListingPhotosManagerProps) {
    const queryClient = useQueryClient();
    const inputRef = useRef<HTMLInputElement>(null);
    const [pickError, setPickError] = useState<string | null>(null);

    const productQuery = useQuery({
        queryKey: ["products", productId],
        queryFn: () => getProduct(productId),
    });

    const images = [...(productQuery.data?.data.images ?? [])].sort(
        (a, b) => a.position - b.position,
    );
    const remainingSlots = MAX_LISTING_IMAGES - images.length;

    const refresh = async () => {
        await queryClient.invalidateQueries({ queryKey: ["products", productId] });
        await queryClient.invalidateQueries({ queryKey: ["products"] });
        await queryClient.invalidateQueries({ queryKey: ["seller", "products"] });
    };

    const upload = useMutation({
        mutationFn: async (files: File[]) => {
            const detail = await getProduct(productId);
            const startPosition = detail.data.images?.length ?? 0;

            if (startPosition + files.length > MAX_LISTING_IMAGES) {
                throw new Error(
                    `A listing can have at most ${MAX_LISTING_IMAGES} images.`,
                );
            }

            const { data: auth } = await getProductImageUploadAuth(productId);
            let position = startPosition;

            for (const file of files) {
                await uploadAndAttachListingImage(productId, file, position, auth);
                position += 1;
            }
        },
        onSuccess: async () => {
            setPickError(null);
            await refresh();
        },
    });

    const remove = useMutation({
        mutationFn: (imageId: string) => removeProductImage(productId, imageId),
        onSuccess: refresh,
    });

    const handleFiles = (fileList: FileList | null) => {
        if (!fileList?.length) {
            return;
        }

        const files = Array.from(fileList);

        if (files.length > remainingSlots) {
            setPickError(
                `You can add ${remainingSlots} more image${remainingSlots === 1 ? "" : "s"} (max ${MAX_LISTING_IMAGES}).`,
            );
            return;
        }

        for (const file of files) {
            const message = validateListingImageFile(file);

            if (message) {
                setPickError(message);
                return;
            }
        }

        setPickError(null);
        upload.mutate(files);
    };

    const busy = upload.isPending || remove.isPending;

    return (
        <div className="surface grid gap-4 p-(--space-panel)">
            <div className="grid gap-1">
                <h3 className="type-body font-medium">Photos</h3>
                {productTitle ? (
                    <p className="type-body text-muted-foreground">{productTitle}</p>
                ) : null}
                <p className="type-body text-muted-foreground">
                    {images.length} of {MAX_LISTING_IMAGES} images. Buyers see these on the listing
                    page and in search.
                </p>
            </div>

            {productQuery.isLoading ? (
                <p className="type-body text-muted-foreground">Loading photos…</p>
            ) : null}

            {productQuery.isError ? (
                <FormAlert
                    message={getApiErrorMessage(
                        productQuery.error,
                        "Unable to load photos for this listing.",
                    )}
                />
            ) : null}

            {images.length > 0 ? (
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {images.map((image) => (
                        <li key={image.id} className="grid gap-2">
                            <ProductImage
                                src={image.thumbnailUrl}
                                alt={image.altText ?? "Listing photo"}
                                className="aspect-square rounded-(--radius-md)"
                            />
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={busy || productQuery.data?.data.status === "archived"}
                                onClick={() => remove.mutate(image.id)}
                            >
                                {remove.isPending && remove.variables === image.id
                                    ? "Removing…"
                                    : "Remove"}
                            </Button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="type-body text-muted-foreground">
                    No photos yet. Listings without photos still appear, but photos help buyers
                    decide.
                </p>
            )}

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                disabled={busy || remainingSlots === 0 || productQuery.data?.data.status === "archived"}
                onChange={(event) => {
                    handleFiles(event.target.files);
                    event.target.value = "";
                }}
            />

            <div className="flex flex-wrap gap-2">
                <Button
                    type="button"
                    variant="outline"
                    disabled={
                        busy || remainingSlots === 0 || productQuery.data?.data.status === "archived"
                    }
                    onClick={() => inputRef.current?.click()}
                >
                    {upload.isPending ? "Uploading…" : "Add photos"}
                </Button>
                {onDone ? (
                    <Button type="button" variant="ghost" onClick={onDone}>
                        Done
                    </Button>
                ) : null}
            </div>

            <FormAlert message={pickError} />
            <FormAlert
                message={
                    upload.isError
                        ? getApiErrorMessage(upload.error, "Unable to upload photos.")
                        : remove.isError
                          ? getApiErrorMessage(remove.error, "Unable to remove photo.")
                          : null
                }
            />
        </div>
    );
}