import type { ListingType, ProductCondition } from "@rewear/shared/products";

export const conditionLabels: Record<ProductCondition, string> = {
    new: "New",
    like_new: "Like new",
    good: "Good",
    fair: "Fair",
};

export const listingTypeLabels: Record<ListingType, string> = {
    sale: "For sale",
    rent: "For rent",
};

export const sortLabels = {
    newest: "Newest",
    price_asc: "Price: low to high",
    price_desc: "Price: high to low",
} as const;
