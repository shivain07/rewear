import { PageSection } from "@/components/layout/page-section";
import { RequireSession } from "@/features/auth/components/require-session";
import { SellPanel } from "@/features/seller/components/sell-panel";

export default function SellPage() {
    return (
        <RequireSession>
            <PageSection
                title="Sell"
                description="Shop profile, listings, and buyer requests for this account."
            >
                <SellPanel />
            </PageSection>
        </RequireSession>
    );
}
