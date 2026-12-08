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
    if (!src) {
        return (
            <div
                className={cn(
                    "type-body flex aspect-[4/5] items-center justify-center bg-muted text-muted-foreground",
                    className,
                )}
            >
                No image
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={cn("aspect-[4/5] w-full object-cover", className)}
        />
    );
}
