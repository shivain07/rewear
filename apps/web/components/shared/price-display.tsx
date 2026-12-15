import { cn } from "@/lib/utils";

export function PriceDisplay({
    amount,
    className,
}: {
    amount: number;
    className?: string;
}) {
    return (
        <span className={cn("font-semibold text-foreground tabular-nums", className)}>
            ₹{amount.toLocaleString("en-IN")}
        </span>
    );
}
