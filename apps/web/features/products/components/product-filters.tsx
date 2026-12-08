"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
    browseProductsSchema,
    type BrowseProductsInput,
    type ListingType,
    type ProductCondition,
} from "@rewear/shared/products";

import { FormAlert } from "@/components/shared/form-alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { appRoutes } from "@/lib/api/endpoints";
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

    function updateDraft<K extends keyof FilterDraft>(key: K, value: FilterDraft[K]) {
        setDraft((current) => ({ ...current, [key]: value }));
    }

    function applyFilters(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const parsed = browseProductsSchema.safeParse({
            q: draft.q.trim() || undefined,
            category: draft.category.trim() || undefined,
            size: draft.size.trim() || undefined,
            condition: draft.condition || undefined,
            listingType: draft.listingType || undefined,
            minPrice: draft.minPrice.trim() || undefined,
            maxPrice: draft.maxPrice.trim() || undefined,
            sort: draft.sort,
        });

        if (!parsed.success) {
            setError(parsed.error.issues[0]?.message ?? "Check the filters and try again.");
            return;
        }

        setError(null);
        router.replace(listingHref(parsed.data), { scroll: false });
    }

    const hasFilters = listingHref(applied) !== appRoutes.search;

    return (
        <form onSubmit={applyFilters} className="surface mb-8 grid gap-4 p-(--space-panel)">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="grid gap-2 sm:col-span-2">
                    <Label htmlFor="product-q">Search</Label>
                    <Input
                        id="product-q"
                        value={draft.q}
                        onChange={(event) => updateDraft("q", event.target.value)}
                        placeholder="Title or description"
                        maxLength={100}
                    />
                </div>
                <div className="grid gap-2">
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
                            updateDraft("condition", event.target.value as FilterDraft["condition"])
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
                <div className="grid gap-2">
                    <Label htmlFor="product-sort">Sort</Label>
                    <select
                        id="product-sort"
                        className={selectClassName}
                        value={draft.sort}
                        onChange={(event) =>
                            updateDraft("sort", event.target.value as FilterDraft["sort"])
                        }
                    >
                        {Object.entries(sortLabels).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
            <FormAlert message={error} />
            <div className="flex flex-wrap gap-2">
                <Button type="submit">Apply</Button>
                {hasFilters ? (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.replace(appRoutes.search, { scroll: false })}
                    >
                        Clear
                    </Button>
                ) : null}
            </div>
        </form>
    );
}

export function ProductFilters({ applied }: { applied: BrowseProductsInput }) {
    return <ProductFilterForm key={listingHref(applied)} applied={applied} />;
}
