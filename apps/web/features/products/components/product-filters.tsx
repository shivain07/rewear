"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import {
    browseProductsSchema,
    type BrowseProductsInput,
    type ListingType,
    type ProductCondition,
} from "@rewear/shared/products";

import { FormAlert } from "@/components/shared/form-alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";
import {
    conditionLabels,
    listingTypeLabels,
    sortLabels,
} from "@/features/products/labels";

const selectClassName =
    "control w-full min-w-0 border border-input bg-background outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

type FilterDraft = {
    q: string;
    category: string;
    size: string;
    condition: "" | ProductCondition;
    listingType: "" | ListingType;
    minPrice: string;
    maxPrice: string;
    sort: BrowseProductsInput["sort"];
};

function draftFromFilters(filters: BrowseProductsInput): FilterDraft {
    return {
        q: filters.q ?? "",
        category: filters.category ?? "",
        size: filters.size ?? "",
        condition: filters.condition ?? "",
        listingType: filters.listingType ?? "",
        minPrice: filters.minPrice === undefined ? "" : String(filters.minPrice),
        maxPrice: filters.maxPrice === undefined ? "" : String(filters.maxPrice),
        sort: filters.sort,
    };
}

function listingHref(filters: BrowseProductsInput) {
    const params = new URLSearchParams();

    if (filters.q) params.set("q", filters.q);
    if (filters.category) params.set("category", filters.category);
    if (filters.size) params.set("size", filters.size);
    if (filters.condition) params.set("condition", filters.condition);
    if (filters.listingType) params.set("listingType", filters.listingType);
    if (filters.minPrice !== undefined) params.set("minPrice", String(filters.minPrice));
    if (filters.maxPrice !== undefined) params.set("maxPrice", String(filters.maxPrice));
    if (filters.sort !== "newest") params.set("sort", filters.sort);

    const query = params.toString();
    return query ? `${appRoutes.search}?${query}` : appRoutes.search;
}

function parseDraft(draft: FilterDraft) {
    return browseProductsSchema.safeParse({
        q: draft.q.trim() || undefined,
        category: draft.category.trim() || undefined,
        size: draft.size.trim() || undefined,
        condition: draft.condition || undefined,
        listingType: draft.listingType || undefined,
        minPrice: draft.minPrice.trim() || undefined,
        maxPrice: draft.maxPrice.trim() || undefined,
        sort: draft.sort,
    });
}

function advancedFilterCount(filters: BrowseProductsInput) {
    let count = 0;
    if (filters.category) count += 1;
    if (filters.size) count += 1;
    if (filters.condition) count += 1;
    if (filters.listingType) count += 1;
    if (filters.minPrice !== undefined) count += 1;
    if (filters.maxPrice !== undefined) count += 1;
    return count;
}

type FilterChip = {
    id: string;
    label: string;
    href: string;
};

function filterChips(applied: BrowseProductsInput): FilterChip[] {
    const chips: FilterChip[] = [];

    const push = (id: string, label: string, next: BrowseProductsInput) => {
        chips.push({ id, label, href: listingHref(next) });
    };

    if (applied.q) {
        push("q", `Search: ${applied.q}`, { ...applied, q: undefined });
    }
    if (applied.category) {
        push("category", `Category: ${applied.category}`, { ...applied, category: undefined });
    }
    if (applied.size) {
        push("size", `Size: ${applied.size}`, { ...applied, size: undefined });
    }
    if (applied.condition) {
        push("condition", `Condition: ${conditionLabels[applied.condition]}`, {
            ...applied,
            condition: undefined,
        });
    }
    if (applied.listingType) {
        push("listingType", `Listing: ${listingTypeLabels[applied.listingType]}`, {
            ...applied,
            listingType: undefined,
        });
    }
    if (applied.minPrice !== undefined) {
        push("minPrice", `Min ₹${applied.minPrice}`, { ...applied, minPrice: undefined });
    }
    if (applied.maxPrice !== undefined) {
        push("maxPrice", `Max ₹${applied.maxPrice}`, { ...applied, maxPrice: undefined });
    }
    if (applied.sort !== "newest") {
        push("sort", `Sort: ${sortLabels[applied.sort]}`, { ...applied, sort: "newest" });
    }

    return chips;
}

export function filtersFromSearchParams(params: URLSearchParams) {
    return browseProductsSchema.safeParse({
        q: params.get("q") ?? undefined,
        category: params.get("category") ?? undefined,
        size: params.get("size") ?? undefined,
        condition: params.get("condition") ?? undefined,
        listingType: params.get("listingType") ?? undefined,
        minPrice: params.get("minPrice") ?? undefined,
        maxPrice: params.get("maxPrice") ?? undefined,
        sort: params.get("sort") ?? undefined,
    });
}

function ProductFilterForm({ applied }: { applied: BrowseProductsInput }) {
    const router = useRouter();
    const [draft, setDraft] = useState(() => draftFromFilters(applied));
    const [error, setError] = useState<string | null>(null);
    const [filtersOpen, setFiltersOpen] = useState(false);

    function updateDraft<K extends keyof FilterDraft>(key: K, value: FilterDraft[K]) {
        setDraft((current) => ({ ...current, [key]: value }));
    }

    function commitDraft(next: FilterDraft, options?: { closeDialog?: boolean }) {
        const parsed = parseDraft(next);

        if (!parsed.success) {
            setError(parsed.error.issues[0]?.message ?? "Check the filters and try again.");
            return false;
        }

        setError(null);
        setDraft(next);
        router.replace(listingHref(parsed.data), { scroll: false });
        if (options?.closeDialog) {
            setFiltersOpen(false);
        }
        return true;
    }

    function onToolbarSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        commitDraft(draft);
    }

    function onSortChange(sort: FilterDraft["sort"]) {
        const next = { ...draft, sort };
        setDraft(next);
        commitDraft(next);
    }

    function onDialogApply() {
        commitDraft(draft, { closeDialog: true });
    }

    function onClearAll() {
        setError(null);
        setFiltersOpen(false);
        router.replace(appRoutes.search, { scroll: false });
    }

    const hasFilters = listingHref(applied) !== appRoutes.search;
    const advancedCount = advancedFilterCount(applied);
    const chips = filterChips(applied);

    return (
        <div className="mb-6 grid gap-3">
            <form
                onSubmit={onToolbarSubmit}
                className="flex flex-col gap-3 sm:flex-row sm:items-end"
            >
                <div className="grid min-w-0 flex-1 gap-2">
                    <Label htmlFor="product-q">Search</Label>
                    <Input
                        id="product-q"
                        value={draft.q}
                        onChange={(event) => updateDraft("q", event.target.value)}
                        placeholder="Title or description"
                        maxLength={100}
                    />
                </div>
                <div className="grid gap-2 sm:w-52">
                    <Label htmlFor="product-sort">Sort</Label>
                    <select
                        id="product-sort"
                        className={selectClassName}
                        value={draft.sort}
                        onChange={(event) =>
                            onSortChange(event.target.value as FilterDraft["sort"])
                        }
                    >
                        {Object.entries(sortLabels).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </select>
                </div>
                <Button
                    type="button"
                    variant="outline"
                    className="sm:mb-0"
                    onClick={() => setFiltersOpen(true)}
                >
                    <SlidersHorizontal className="size-4" aria-hidden />
                    Filters
                    {advancedCount > 0 ? (
                        <Badge variant="secondary" className="ml-1">
                            {advancedCount}
                        </Badge>
                    ) : null}
                </Button>
                <Button type="submit" className="sm:mb-0">
                    Search
                </Button>
            </form>

            {chips.length > 0 ? (
                <ul className="flex flex-wrap gap-2">
                    {chips.map((chip) => (
                        <li key={chip.id}>
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                className="h-7 rounded-4xl px-2.5 text-xs font-normal"
                                onClick={() =>
                                    router.replace(chip.href, { scroll: false })
                                }
                            >
                                {chip.label}
                                <span className="sr-only"> (remove)</span>
                                <span aria-hidden className="text-muted-foreground">
                                    {" "}
                                    ×
                                </span>
                            </Button>
                        </li>
                    ))}
                    {hasFilters ? (
                        <li>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                className="h-7 px-2.5 text-xs"
                                onClick={onClearAll}
                            >
                                Clear all
                            </Button>
                        </li>
                    ) : null}
                </ul>
            ) : null}

            <FormAlert message={error} />

            <Dialog open={filtersOpen} onOpenChange={setFiltersOpen}>
                <DialogContent className={cn("max-sm:max-h-[85vh] max-sm:overflow-y-auto")}>
                    <DialogHeader>
                        <DialogTitle>Filters</DialogTitle>
                        <DialogDescription>
                            Narrow by category, size, condition, listing type, and price. Apply updates
                            the address bar.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2 sm:col-span-2">
                            <Label htmlFor="product-category">Category</Label>
                            <Input
                                id="product-category"
                                value={draft.category}
                                onChange={(event) => updateDraft("category", event.target.value)}
                                maxLength={80}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="product-size">Size</Label>
                            <Input
                                id="product-size"
                                value={draft.size}
                                onChange={(event) => updateDraft("size", event.target.value)}
                                maxLength={30}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="product-condition">Condition</Label>
                            <select
                                id="product-condition"
                                className={selectClassName}
                                value={draft.condition}
                                onChange={(event) =>
                                    updateDraft(
                                        "condition",
                                        event.target.value as FilterDraft["condition"],
                                    )
                                }
                            >
                                <option value="">Any</option>
                                {Object.entries(conditionLabels).map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="product-listing-type">Listing</Label>
                            <select
                                id="product-listing-type"
                                className={selectClassName}
                                value={draft.listingType}
                                onChange={(event) =>
                                    updateDraft(
                                        "listingType",
                                        event.target.value as FilterDraft["listingType"],
                                    )
                                }
                            >
                                <option value="">Any</option>
                                {Object.entries(listingTypeLabels).map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="product-min-price">Min price (₹)</Label>
                            <Input
                                id="product-min-price"
                                inputMode="numeric"
                                value={draft.minPrice}
                                onChange={(event) => updateDraft("minPrice", event.target.value)}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="product-max-price">Max price (₹)</Label>
                            <Input
                                id="product-max-price"
                                inputMode="numeric"
                                value={draft.maxPrice}
                                onChange={(event) => updateDraft("maxPrice", event.target.value)}
                            />
                        </div>
                    </div>
                    <DialogFooter className="mt-2">
                        {hasFilters ? (
                            <Button type="button" variant="outline" onClick={onClearAll}>
                                Clear all
                            </Button>
                        ) : null}
                        <Button type="button" onClick={onDialogApply}>
                            Apply filters
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}

export function ProductFilters({ applied }: { applied: BrowseProductsInput }) {
    return <ProductFilterForm key={listingHref(applied)} applied={applied} />;
}