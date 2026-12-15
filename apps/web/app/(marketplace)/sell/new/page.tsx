import { RequireSession } from "@/features/auth/components/require-session";
import { NewListingPanel } from "@/features/seller/components/new-listing-panel";

export default function NewListingPage() {
    return (
        <RequireSession>
            <NewListingPanel />
        </RequireSession>
    );
}
