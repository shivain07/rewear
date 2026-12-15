import { RequireSession } from "@/features/auth/components/require-session";
import { SellPanel } from "@/features/seller/components/sell-panel";

export default function SellerRequestsPage() {
    return (
        <RequireSession>
            <SellPanel section="requests" />
        </RequireSession>
    );
}
