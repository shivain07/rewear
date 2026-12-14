import { RequireSession } from "@/features/auth/components/require-session";
import { ConversationThread } from "@/features/conversations/components/conversation-thread";

export default async function ConversationPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    return (
        <RequireSession>
            <ConversationThread conversationId={id} />
        </RequireSession>
    );
}
