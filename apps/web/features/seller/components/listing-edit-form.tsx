"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import {
    listingTypeSchema,
    productConditionSchema,
    updateProductSchema,
    type Product,
} from "@rewear/shared/products";

type ListingEditInput = z.input<typeof updateProductSchema>;

import { FormAlert } from "@/components/shared/form-alert";
import { SelectField } from "@/components/shared/select-field";
import { TextAreaField } from "@/components/shared/text-area-field";
import { TextField } from "@/components/shared/text-field";
import { Button } from "@/components/ui/button";
import { conditionLabels, listingTypeLabels } from "@/features/products/labels";
import { updateListing } from "@/features/seller/api/seller";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { marketplaceCategories } from "@/lib/constants/marketplace";

export function ListingEditForm({
    product,
    onSuccess,
}: {
    product: Product;
    onSuccess?: () => void;
}) {
    const queryClient = useQueryClient();
    const form = useForm<ListingEditInput>({
        resolver: zodResolver(updateProductSchema),
        defaultValues: {
            title: product.title,
            description: product.description ?? "",
            price: product.price,
            stock: product.stock,
            category: product.category ?? marketplaceCategories[0].query,
            size: product.size ?? "",
            condition: product.condition ?? "good",
            listingType: product.listingType ?? "sale",
        },
    });

    const save = useMutation({
        mutationFn: (values: ListingEditInput) => {
            const parsed = updateProductSchema.parse({
                ...values,
                title: values.title?.trim(),
                description:
                    values.description === undefined
                        ? undefined
                        : values.description?.trim()
                          ? values.description.trim()
                          : null,
                size:
                    values.size === undefined
                        ? undefined
                        : values.size?.trim()
                          ? values.size.trim()
                          : null,
            });

            return updateListing(product.id, parsed);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["seller", "products"] });
            await queryClient.invalidateQueries({ queryKey: ["seller", "dashboard"] });
            await queryClient.invalidateQueries({ queryKey: ["products", product.id] });
            await queryClient.invalidateQueries({ queryKey: ["products"] });
            onSuccess?.();
        },
    });

    return (
        <form
            className="grid gap-4"
            noValidate
            onSubmit={form.handleSubmit((values) => save.mutate(values))}
        >
            <TextField
                id={`edit-title-${product.id}`}
                label="Title"
                error={form.formState.errors.title?.message}
                {...form.register("title")}
            />
            <TextAreaField
                id={`edit-description-${product.id}`}
                label="Description"
                error={form.formState.errors.description?.message}
                {...form.register("description")}
            />
            <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                    id={`edit-price-${product.id}`}
                    label="Price (₹)"
                    type="number"
                    min={1}
                    step={1}
                    error={form.formState.errors.price?.message}
                    {...form.register("price", { valueAsNumber: true })}
                />
                <TextField
                    id={`edit-stock-${product.id}`}
                    label="Stock"
                    type="number"
                    min={0}
                    step={1}
                    error={form.formState.errors.stock?.message}
                    {...form.register("stock", { valueAsNumber: true })}
                />
                <SelectField
                    id={`edit-category-${product.id}`}
                    label="Category"
                    error={form.formState.errors.category?.message}
                    {...form.register("category")}
                >
                    {marketplaceCategories.map((category) => (
                        <option key={category.slug} value={category.query}>
                            {category.label}
                        </option>
                    ))}
                </SelectField>
                <TextField
                    id={`edit-size-${product.id}`}
                    label="Size"
                    error={form.formState.errors.size?.message}
                    {...form.register("size")}
                />
                <SelectField
                    id={`edit-condition-${product.id}`}
                    label="Condition"
                    error={form.formState.errors.condition?.message}
                    {...form.register("condition")}
                >
                    {productConditionSchema.options.map((condition) => (
                        <option key={condition} value={condition}>
                            {conditionLabels[condition]}
                        </option>
                    ))}
                </SelectField>
                <SelectField
                    id={`edit-type-${product.id}`}
                    label="Listing type"
                    error={form.formState.errors.listingType?.message}
                    {...form.register("listingType")}
                >
                    {listingTypeSchema.options.map((listingType) => (
                        <option key={listingType} value={listingType}>
                            {listingTypeLabels[listingType]}
                        </option>
                    ))}
                </SelectField>
            </div>
            <FormAlert
                message={
                    save.isError
                        ? getApiErrorMessage(save.error, "Unable to save changes.")
                        : null
                }
            />
            <Button type="submit" className="w-fit" disabled={save.isPending}>
                {save.isPending ? "Saving…" : "Save changes"}
            </Button>
        </form>
    );
}