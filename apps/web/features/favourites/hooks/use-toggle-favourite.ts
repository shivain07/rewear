import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
    addFavourite,
    removeFavourite,
} from "@/features/favourites/api/favourites";

export function useToggleFavourite() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({
            productId,
            favourited,
        }: {
            productId: string;
            favourited: boolean;
        }) => {
            if (favourited) {
                return removeFavourite(productId);
            }

            return addFavourite(productId);
        },
        onMutate: async ({ productId, favourited }) => {
            await queryClient.cancelQueries({ queryKey: ["favourites", "ids"] });

            const previous = queryClient.getQueryData<{ data: string[] }>([
                "favourites",
                "ids",
            ]);

            queryClient.setQueryData<{ data: string[] }>(
                ["favourites", "ids"],
                (current) => {
                    const ids = current?.data ?? [];

                    if (favourited) {
                        return {
                            ...current,
                            success: true as const,
                            data: ids.filter((id) => id !== productId),
                        };
                    }

                    if (ids.includes(productId)) {
                        return current ?? { success: true as const, data: ids };
                    }

                    return {
                        ...current,
                        success: true as const,
                        data: [productId, ...ids],
                    };
                },
            );

            return { previous };
        },
        onError: (_error, _variables, context) => {
            if (context?.previous) {
                queryClient.setQueryData(
                    ["favourites", "ids"],
                    context.previous,
                );
            }
        },
        onSettled: async () => {
            await queryClient.invalidateQueries({ queryKey: ["favourites", "ids"] });
            await queryClient.invalidateQueries({ queryKey: ["favourites", "list"] });
        },
    });
}