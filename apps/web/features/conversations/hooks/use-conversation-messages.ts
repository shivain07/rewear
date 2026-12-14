import { useInfiniteQuery } from "@tanstack/react-query";

import { listMessages } from "@/features/conversations/api/conversations";

export function useConversationMessages(conversationId: string) {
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
        refetchInterval: 1000*12, // 12 seconds
    });
}
