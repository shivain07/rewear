"use client";

import { useRouter } from "next/navigation";

import { FavouriteButton } from "@/components/shared/favourite-button";
import { useFavouriteIds } from "@/features/favourites/hooks/use-favourite-ids";
import { useToggleFavourite } from "@/features/favourites/hooks/use-toggle-favourite";
import { appRoutes } from "@/lib/api/endpoints";
import { useAuthStore } from "@/stores/auth.store";

export function ProductFavouriteControl({
    productId,
    tone = "default",
}: {
    productId: string;
    tone?: "default" | "overlay";
}) {
    const router = useRouter();
    const sessionStatus = useAuthStore((state) => state.sessionStatus);
    const favouriteIdsQuery = useFavouriteIds();
    const toggleFavourite = useToggleFavourite();

    const favourited =
        favouriteIdsQuery.data?.data.includes(productId) ?? false;
    const isBusy =
        sessionStatus === "pending" ||
        favouriteIdsQuery.isLoading ||
        toggleFavourite.isPending;

    const label = favourited ? "Remove from favourites" : "Save to favourites";

    return (
        <FavouriteButton
            pressed={favourited}
            disabled={isBusy}
            tone={tone}
            label={
                sessionStatus !== "authenticated"
                    ? "Sign in to save"
                    : label
            }
            onPressedChange={() => {
                if (sessionStatus !== "authenticated") {
                    router.push(appRoutes.login);
                    return;
                }

                toggleFavourite.mutate({
                    productId,
                    favourited,
                });
            }}
        />
    );
}