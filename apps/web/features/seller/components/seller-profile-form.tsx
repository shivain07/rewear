"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
    createSellerProfileSchema,
    type CreateSellerProfileInput,
    type SellerProfile,
} from "@rewear/shared/sellers";

import { FormAlert } from "@/components/shared/form-alert";
import { TextAreaField } from "@/components/shared/text-area-field";
import { TextField } from "@/components/shared/text-field";
import { Button } from "@/components/ui/button";
import { createSellerProfile, updateSellerProfile } from "@/features/seller/api/seller";
import { getApiErrorMessage } from "@/lib/api/error-message";

export function SellerProfileForm({ profile }: { profile?: SellerProfile }) {
    const queryClient = useQueryClient();
    const save = useMutation({
        mutationFn: (input: CreateSellerProfileInput) =>
            profile ? updateSellerProfile(input) : createSellerProfile(input),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["seller", "profile"] });
        },
    });
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateSellerProfileInput>({
        resolver: zodResolver(createSellerProfileSchema),
        defaultValues: {
            shopName: profile?.shopName ?? "",
            bio: profile?.bio ?? "",
            location: profile?.location ?? "",
        },
    });

    return (
        <form
            className="grid gap-4"
            noValidate
            onSubmit={handleSubmit((values) => {
                save.mutate({
                    shopName: values.shopName.trim(),
                    bio: values.bio?.trim() ? values.bio.trim() : null,
                    location: values.location?.trim() ? values.location.trim() : null,
                });
            })}
        >
            <TextField
                id="shop-name"
                label="Shop name"
                error={errors.shopName?.message}
                {...register("shopName")}
            />
            <TextAreaField
                id="shop-bio"
                label="Bio"
                error={errors.bio?.message}
                {...register("bio")}
            />
            <TextField
                id="shop-location"
                label="Location"
                error={errors.location?.message}
                {...register("location")}
            />
            <FormAlert
                message={
                    save.isError
                        ? getApiErrorMessage(save.error, "Unable to save the shop profile.")
                        : null
                }
            />
            <Button type="submit" className="w-full sm:w-fit" disabled={save.isPending}>
                {save.isPending ? "Saving…" : profile ? "Save profile" : "Create shop profile"}
            </Button>
        </form>
    );
}
