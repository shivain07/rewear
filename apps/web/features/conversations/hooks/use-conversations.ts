import { useQuery } from "@tanstack/react-query";

import { listConversations } from "@/features/conversations/api/conversations";

export function useConversations() {
    return useQuery({
        queryKey: ["conversations"],
        queryFn: listConversations,
        refetchInterval: 10_000,
    });
}
