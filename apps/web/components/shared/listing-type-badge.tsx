import type { ListingType } from "@rewear/shared/products";

const labels: Record<ListingType, string> = {
    sale: "Sale",
    rent: "Rent",
};

export function ListingTypeBadge({ type }: { type: ListingType }) {
    return (
        <span className="inline-flex h-6 items-center rounded-md bg-foreground px-2 text-[11px] font-medium tracking-wide text-background uppercase">
            {labels[type]}
        </span>
    );
}
