"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import {
    createProductSchema,
    listingTypeSchema,
    productConditionSchema,
} from "@rewear/shared/products";

type ListingFormInput = z.input<typeof createProductSchema>;

import { FormAlert } from "@/components/shared/form-alert";
import { SelectField } from "@/components/shared/select-field";
import { TextAreaField } from "@/components/shared/text-area-field";
import { TextField } from "@/components/shared/text-field";
import { Button } from "@/components/ui/button";
import { conditionLabels, listingTypeLabels } from "@/features/products/labels";
import { ListingPhotosManager } from "@/features/seller/components/listing-photos-manager";
import { createListing } from "@/features/seller/api/seller";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { marketplaceCategories } from "@/lib/constants/marketplace";

export function ListingForm() {
    const queryClient = useQueryClient();
    const [photosFor, setPhotosFor] = useState<{
        id: string;
        title: string;
    } | null>(null);
    const form = useForm<ListingFormInput>({
        resolver: zodResolver(createProductSchema),
        defaultValues: {
            title: "",
            description: "",
            price: undefined as unknown as number,
            stock: 1,
            category: marketplaceCategories[0].query,
            size: "",
            condition: "good",
            listingType: "sale",
        },
    });
    const create = useMutation({
        mutationFn: createListing,
        onSuccess: async (response) => {
            const product = response.data;
            setPhotosFor({ id: product.id, title: product.title });
            form.reset();
            await queryClient.invalidateQueries({ queryKey: ["seller", "products"] });
            await queryClient.invalidateQueries({ queryKey: ["seller", "dashboard"] });
            await queryClient.invalidateQueries({ queryKey: ["products"] });
        },
    });

    return (
        <form
            className="grid gap-6"
            noValidate
            onSubmit={form.handleSubmit((values) => {
                const parsed = createProductSchema.parse({
                    ...values,
                    title: values.title.trim(),
                    description: values.description?.trim() ? values.description.trim() : null,
                    size: values.size?.trim() ? values.size.trim() : null,
                });

                create.mutate(parsed);
            })}
        >
            <section className="grid gap-4">
                <h2 className="text-sm font-medium">Details</h2>
                <TextField
                    id="listing-title"
                    label="Title"
                    error={form.formState.errors.title?.message}
                    {...form.register("title")}
                />
                <TextAreaField
                    id="listing-description"
                    label="Description"
                    error={form.formState.errors.description?.message}
                    {...form.register("description")}
                />
            </section>
            <section className="grid gap-4 border-t border-border pt-6">
                <h2 className="text-sm font-medium">Price and stock</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextField
                        id="listing-price"
                        label="Price (₹)"
                        type="number"
                        min={1}
                        step={1}
                        error={form.formState.errors.price?.message}
                        {...form.register("price", { valueAsNumber: true })}
                    />
                    <TextField
                        id="listing-stock"
                        label="Stock"
                        type="number"
                        min={0}
                        step={1}
                        error={form.formState.errors.stock?.message}
                        {...form.register("stock", { valueAsNumber: true })}
                    />
                </div>
            </section>
            <section className="grid gap-4 border-t border-border pt-6">
                <h2 className="text-sm font-medium">Item</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                    <SelectField
                        id="listing-category"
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
                        id="listing-size"
                        label="Size"
                        error={form.formState.errors.size?.message}
                        {...form.register("size")}
                    />
                    <SelectField
                        id="listing-condition"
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
                        id="listing-type"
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
            </section>
            <p className="type-body text-muted-foreground">
                Photos are added after the listing exists. This step saves the details first.
            </p>
            <FormAlert
                message={
                    create.isError
                        ? getApiErrorMessage(create.error, "Unable to create the listing.")
                        : create.isSuccess
                          ? null
                          : null
                }
            />
            <Button type="submit" className="w-full sm:w-fit" disabled={create.isPending}>
                {create.isPending ? "Saving…" : "Create listing"}
            </Button>
            {photosFor ? (
                <ListingPhotosManager
                    productId={photosFor.id}
                    productTitle={photosFor.title}
                    onDone={() => setPhotosFor(null)}
                />
            ) : null}
        </form>
    );
}
