"use client";

import { Heart } from "lucide-react";

import { cn } from "@/lib/utils";

export function FavouriteButton({
    pressed = false,
    disabled = false,
    label = "Save",
    onPressedChange,
}: {
    pressed?: boolean;
    disabled?: boolean;
    label?: string;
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
            className="control-square inline-flex items-center justify-center border border-border bg-background/90 text-foreground disabled:opacity-60"
        >
            <Heart className={cn("control-icon", pressed && "fill-current text-primary")} />
        </button>
    );
}
