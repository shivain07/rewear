"use client";

import { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";

import { cn } from "@/lib/utils";

export function ProductImage({
    src,
    alt,
    className,
}: {
    src?: string | null;
    alt: string;
    className?: string;
}) {
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        setFailed(false);
    }, [src]);

    const showImage = Boolean(src) && !failed;

    return (
        <div
            className={cn(
                "flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[10px] border border-border bg-(--image-well)",
                className,
            )}
        >
            {showImage ? (
                <img
                    src={src ?? undefined}
                    alt={alt}
                    onError={() => setFailed(true)}
                    className="h-full w-full object-contain object-center"
                />
            ) : (
                <span className="flex flex-col items-center gap-1 px-3 text-center text-muted-foreground">
                    <ImageOff className="size-5" aria-hidden />
                    <span className="text-xs">No photo</span>
                </span>
            )}
        </div>
    );
}
