import { useInfiniteQuery } from "@tanstack/react-query";

import { listMessages } from "@/features/conversations/api/conversations";
import { useAuthStore } from "@/stores/auth.store";

export function useConversationMessages(conversationId: string) {
    const sessionStatus = useAuthStore((state) => state.sessionStatus);
    const isAuthenticated = sessionStatus === "authenticated";

    return useInfiniteQuery({
        queryKey: ["conversations", conversationId, "messages"],
        queryFn: ({ pageParam }) =>
            listMessages(conversationId, {
                limit: 30,
                ...(pageParam ? { before: pageParam } : {}),
            }),
        initialPageParam: undefined as string | undefined,
        getNextPageParam: (lastPage) =>
            lastPage.data.hasMore ? (lastPage.data.nextCursor ?? undefined) : undefined,
        enabled: isAuthenticated,
        refetchInterval: isAuthenticated ? 12_000 : false,
    });
}
