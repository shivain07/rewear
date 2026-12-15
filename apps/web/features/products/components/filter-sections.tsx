import type { ListingType, ProductCondition } from "@rewear/shared/products";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { marketplaceCategories } from "@/lib/constants/marketplace";
import { cn } from "@/lib/utils";
import { conditionLabels } from "@/features/products/labels";

const apparelSizes = ["XS", "S", "M", "L", "XL", "XXL"] as const;

const listingChoices: { value: "" | ListingType; label: string }[] = [
    { value: "", label: "All" },
    { value: "sale", label: "Buy" },
    { value: "rent", label: "Rent" },
];

export type FilterDraft = {
    q: string;
    category: string;
    size: string;
    condition: "" | ProductCondition;
    listingType: "" | ListingType;
    minPrice: string;
    maxPrice: string;
    sort: "newest" | "price_asc" | "price_desc";
};

function OptionButton({
    selected,
    children,
    onClick,
}: {
    selected: boolean;
    children: React.ReactNode;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            aria-pressed={selected}
            onClick={onClick}
            className={cn(
                "inline-flex h-10 items-center justify-center rounded-[10px] border px-3 text-sm",
                selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-foreground",
            )}
        >
            {children}
        </button>
    );
}

function FilterGroup({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <fieldset className="grid gap-2">
            <legend className="mb-1 p-0 text-sm font-medium text-foreground">{label}</legend>
            {children}
        </fieldset>
    );
}

export function FilterSections({
    draft,
    idPrefix,
    commitOnBlur = false,
    onChange,
}: {
    draft: FilterDraft;
    idPrefix: string;
    commitOnBlur?: boolean;
    onChange: (next: FilterDraft, commit: boolean) => void;
}) {
    const sizeSelected = apparelSizes.find(
        (size) => size.toLowerCase() === draft.size.trim().toLowerCase(),
    );

    return (
        <div className="grid gap-6">
            <FilterGroup label="Category">
                <div className="flex flex-wrap gap-2">
                    <OptionButton
                        selected={draft.category.trim() === ""}
                        onClick={() => onChange({ ...draft, category: "" }, true)}
                    >
                        All
                    </OptionButton>
                    {marketplaceCategories.map((category) => (
                        <OptionButton
                            key={category.slug}
                            selected={draft.category.trim() === category.query}
                            onClick={() =>
                                onChange({ ...draft, category: category.query }, true)
                            }
                        >
                            {category.label}
                        </OptionButton>
                    ))}
                </div>
                <Label htmlFor={`${idPrefix}-category`} className="sr-only">
                    Category name
                </Label>
                <Input
                    id={`${idPrefix}-category`}
                    value={draft.category}
                    maxLength={80}
                    placeholder="Or type a category"
                    autoComplete="off"
                    onChange={(event) =>
                        onChange({ ...draft, category: event.target.value }, false)
                    }
                    onBlur={
                        commitOnBlur ? () => onChange(draft, true) : undefined
                    }
                />
            </FilterGroup>

            <FilterGroup label="Buy or rent">
                <div className="flex flex-wrap gap-2">
                    {listingChoices.map((choice) => (
                        <OptionButton
                            key={choice.label}
                            selected={draft.listingType === choice.value}
                            onClick={() =>
                                onChange({ ...draft, listingType: choice.value }, true)
                            }
                        >
                            {choice.label}
                        </OptionButton>
                    ))}
                </div>
            </FilterGroup>

            <FilterGroup label="Size">
                <div className="flex flex-wrap gap-2">
                    {apparelSizes.map((size) => (
                        <OptionButton
                            key={size}
                            selected={sizeSelected === size}
                            onClick={() =>
                                onChange(
                                    { ...draft, size: sizeSelected === size ? "" : size },
                                    true,
                                )
                            }
                        >
                            {size}
                        </OptionButton>
                    ))}
                </div>
                <Label htmlFor={`${idPrefix}-size`} className="sr-only">
                    Size
                </Label>
                <Input
                    id={`${idPrefix}-size`}
                    value={draft.size}
                    maxLength={30}
                    placeholder="Or type a size"
                    autoComplete="off"
                    onChange={(event) =>
                        onChange({ ...draft, size: event.target.value }, false)
                    }
                    onBlur={
                        commitOnBlur ? () => onChange(draft, true) : undefined
                    }
                />
            </FilterGroup>

            <FilterGroup label="Condition">
                <div className="flex flex-wrap gap-2">
                    <OptionButton
                        selected={draft.condition === ""}
                        onClick={() => onChange({ ...draft, condition: "" }, true)}
                    >
                        Any
                    </OptionButton>
                    {Object.entries(conditionLabels).map(([value, label]) => (
                        <OptionButton
                            key={value}
                            selected={draft.condition === value}
                            onClick={() =>
                                onChange(
                                    {
                                        ...draft,
                                        condition: value as FilterDraft["condition"],
                                    },
                                    true,
                                )
                            }
                        >
                            {label}
                        </OptionButton>
                    ))}
                </div>
            </FilterGroup>

            <FilterGroup label="Price (₹)">
                <div className="grid grid-cols-2 gap-3">
                    <div className="grid gap-2">
                        <Label htmlFor={`${idPrefix}-min-price`}>Min</Label>
                        <Input
                            id={`${idPrefix}-min-price`}
                            inputMode="numeric"
                            value={draft.minPrice}
                            autoComplete="off"
                            onChange={(event) =>
                                onChange({ ...draft, minPrice: event.target.value }, false)
                            }
                            onBlur={
                                commitOnBlur ? () => onChange(draft, true) : undefined
                            }
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor={`${idPrefix}-max-price`}>Max</Label>
                        <Input
                            id={`${idPrefix}-max-price`}
                            inputMode="numeric"
                            value={draft.maxPrice}
                            autoComplete="off"
                            onChange={(event) =>
                                onChange({ ...draft, maxPrice: event.target.value }, false)
                            }
                            onBlur={
                                commitOnBlur ? () => onChange(draft, true) : undefined
                            }
                        />
                    </div>
                </div>
            </FilterGroup>
        </div>
    );
}
