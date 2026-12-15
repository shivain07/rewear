"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import {
    browseProductsSchema,
    type BrowseProductsInput,
} from "@rewear/shared/products";

import { FormAlert } from "@/components/shared/form-alert";
import { SearchHeader } from "@/components/layout/search-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";
import {
    FilterSections,
    type FilterDraft,
} from "@/features/products/components/filter-sections";
import { FilterDrawer } from "@/features/products/components/filter-drawer";
import {
    conditionLabels,
    listingTypeLabels,
    sortLabels,
} from "@/features/products/labels";

const selectClassName =
    "control w-full min-w-0 border border-input bg-card outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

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
        push("category", applied.category, { ...applied, category: undefined });
    }
    if (applied.size) {
        push("size", `Size ${applied.size}`, { ...applied, size: undefined });
    }
    if (applied.condition) {
        push("condition", conditionLabels[applied.condition], {
            ...applied,
            condition: undefined,
        });
    }
    if (applied.listingType) {
        push("listingType", listingTypeLabels[applied.listingType], {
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
        push("sort", sortLabels[applied.sort], { ...applied, sort: "newest" });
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

function ProductFilterForm({
    applied,
    title,
    summary,
    children,
}: {
    applied: BrowseProductsInput;
    title: string;
    summary?: string;
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [draft, setDraft] = useState(() => draftFromFilters(applied));
    const [error, setError] = useState<string | null>(null);
    const [filtersOpen, setFiltersOpen] = useState(false);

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

    function onSortChange(sort: FilterDraft["sort"]) {
        commitDraft({ ...draft, sort });
    }

    function onDesktopChange(next: FilterDraft, commit: boolean) {
        setDraft(next);
        if (!commit) {
            return;
        }

        const parsed = parseDraft(next);
        if (parsed.success && listingHref(parsed.data) === listingHref(applied)) {
            setError(null);
            return;
        }

        commitDraft(next);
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
        <div>
            <div className="mb-5 grid gap-3">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <SearchHeader title={title} summary={summary} className="md:flex-1" />
                    <div className="flex items-center gap-2">
                        <label htmlFor="product-sort" className="sr-only">
                            Sort
                        </label>
                        <select
                            id="product-sort"
                            className={cn(selectClassName, "min-w-0 flex-1 sm:w-48 sm:flex-none")}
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
                        <Button
                            type="button"
                            variant="outline"
                            className="shrink-0 xl:hidden"
                            onClick={() => setFiltersOpen(true)}
                        >
                            <SlidersHorizontal className="size-4" aria-hidden />
                            Filter
                            {advancedCount > 0 ? (
                                <Badge variant="secondary">{advancedCount}</Badge>
                            ) : null}
                        </Button>
                    </div>
                </div>

                {chips.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <p className="text-sm font-medium text-foreground">Filters</p>
                        <ul className="flex flex-wrap items-center gap-2">
                            {chips.map((chip) => (
                                <li key={chip.id}>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        className="h-9 rounded-[10px] px-3 text-xs font-normal"
                                        onClick={() => router.replace(chip.href, { scroll: false })}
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
                                        className="h-9 px-3 text-xs"
                                        onClick={onClearAll}
                                    >
                                        Clear all
                                    </Button>
                                </li>
                            ) : null}
                        </ul>
                    </div>
                ) : null}

                <FormAlert message={error} />
            </div>

            <div className="xl:grid xl:grid-cols-[16rem_minmax(0,1fr)] xl:items-start xl:gap-8">
                <aside className="hidden xl:block">
                    <div className="sticky top-[calc(var(--header-height)+3.75rem)]">
                        <FilterSections
                            draft={draft}
                            idPrefix="desktop-filter"
                            commitOnBlur
                            onChange={onDesktopChange}
                        />
                    </div>
                </aside>
                <div className="min-w-0">{children}</div>
            </div>

            <FilterDrawer
                open={filtersOpen}
                onOpenChange={setFiltersOpen}
                error={error}
                onClear={onClearAll}
                onApply={() => commitDraft(draft, { closeDialog: true })}
            >
                <FilterSections
                    draft={draft}
                    idPrefix="mobile-filter"
                    onChange={(next) => setDraft(next)}
                />
            </FilterDrawer>
        </div>
    );
}

export function ProductFilters({
    applied,
    title,
    summary,
    children,
}: {
    applied: BrowseProductsInput;
    title: string;
    summary?: string;
    children: React.ReactNode;
}) {
    return (
        <ProductFilterForm key={listingHref(applied)} applied={applied} title={title} summary={summary}>
            {children}
        </ProductFilterForm>
    );
}
