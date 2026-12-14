import { PageSection } from "@/components/layout/page-section";
import { ProfilePanel } from "@/features/auth/components/profile-panel";
import { RequireSession } from "@/features/auth/components/require-session";

export default function ProfilePage() {
    return (
        <RequireSession>
            <PageSection title="Profile" description="Your account uses one login for buying and selling.">
                <ProfilePanel />
            </PageSection>
        </RequireSession>
    );
}
