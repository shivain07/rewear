"use client";

import { useState } from "react";

import { ProductImage } from "@/components/shared/product-image";
import { cn } from "@/lib/utils";

export function ProductGallery({
    images,
}: {
    images: { id: string; src: string; alt: string }[];
}) {
    const [selectedId, setSelectedId] = useState(images[0]?.id);
    const selected = images.find((image) => image.id === selectedId) ?? images[0];

    if (!selected) {
        return <ProductImage alt="Product photo" />;
    }

    return (
        <div className="grid gap-2">
            <ProductImage src={selected.src} alt={selected.alt} />
            {images.length > 1 ? (
                <div className="grid grid-cols-4 gap-2">
                    {images.map((image) => {
                        const current = image.id === selected.id;

                        return (
                            <button
                                key={image.id}
                                type="button"
                                aria-label={`Show photo: ${image.alt}`}
                                aria-pressed={current}
                                onClick={() => setSelectedId(image.id)}
                                className={cn(
                                    "overflow-hidden rounded-md",
                                    current && "ring-2 ring-ring",
                                )}
                            >
                                <ProductImage src={image.src} alt="" className="aspect-square" />
                            </button>
                        );
                    })}
                </div>
            ) : null}
        </div>
    );
}
