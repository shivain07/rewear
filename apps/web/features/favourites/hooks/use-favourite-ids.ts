import { useQuery } from "@tanstack/react-query";

import { listFavouriteIds } from "@/features/favourites/api/favourites";
import { useAuthStore } from "@/stores/auth.store";

export function useFavouriteIds() {
    const sessionStatus = useAuthStore((state) => state.sessionStatus);

    return useQuery({
        queryKey: ["favourites", "ids"],
        queryFn: listFavouriteIds,
        enabled: sessionStatus === "authenticated",
    });
}