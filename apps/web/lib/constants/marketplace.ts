export const marketplaceCategories = [
    { slug: "clothes", label: "Clothes", query: "Clothes" },
    { slug: "shoes", label: "Shoes", query: "Shoes" },
] as const;

export type MarketplaceCategory = (typeof marketplaceCategories)[number];

export function categoryBySlug(slug: string) {
    return marketplaceCategories.find((category) => category.slug === slug);
}
