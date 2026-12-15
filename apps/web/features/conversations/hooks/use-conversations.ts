import { useQuery } from "@tanstack/react-query";

import { listConversations } from "@/features/conversations/api/conversations";
import { useAuthStore } from "@/stores/auth.store";

export function useConversations() {
    const sessionStatus = useAuthStore((state) => state.sessionStatus);
    const isAuthenticated = sessionStatus === "authenticated";

    return useQuery({
        queryKey: ["conversations"],
        queryFn: listConversations,
        enabled: isAuthenticated,
        refetchInterval: isAuthenticated ? 10_000 : false,
    });
}
