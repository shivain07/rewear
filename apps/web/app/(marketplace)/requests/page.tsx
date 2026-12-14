import { PageSection } from "@/components/layout/page-section";
import { RequireSession } from "@/features/auth/components/require-session";
import { SentRequests } from "@/features/requests/components/sent-requests";

export default function BuyerRequestsPage() {
    return (
        <RequireSession>
            <PageSection
                title="Your requests"
                description="Rquests sent and received"
            >
                <SentRequests />
            </PageSection>
        </RequireSession>
    );
}
