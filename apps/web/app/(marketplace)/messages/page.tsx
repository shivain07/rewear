import { PageSection } from "@/components/layout/page-section";
import { RequireSession } from "@/features/auth/components/require-session";
import { InboxList } from "@/features/conversations/components/inbox-list";

export default function MessagesPage() {
    return (
        <RequireSession>
            <PageSection
                title="Inbox"
                description="Conversations open when a buyer sends a purchase or rent request."
                marginTop={4}
            >
                <InboxList />
            </PageSection>
        </RequireSession>
    );
}
