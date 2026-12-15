"use client";

import { Heart } from "lucide-react";

import { cn } from "@/lib/utils";

export function FavouriteButton({
    pressed = false,
    disabled = false,
    label = "Save",
    tone = "default",
    onPressedChange,
}: {
    pressed?: boolean;
    disabled?: boolean;
    label?: string;
    tone?: "default" | "overlay";
    onPressedChange?: (pressed: boolean) => void;
}) {
    return (
        <button
            type="button"
            aria-pressed={pressed}
            aria-label={label}
            disabled={disabled}
            onClick={(event) => {
                event.stopPropagation();
                event.preventDefault();
                onPressedChange?.(!pressed);
            }}
            className={cn(
                "inline-flex items-center justify-center border border-border text-foreground disabled:opacity-60",
                tone === "overlay"
                    ? "size-9 rounded-full bg-white"
                    : "control-square bg-background/90",
            )}
        >
            <Heart className={cn("size-4", pressed && "fill-current")} />
        </button>
    );
}
