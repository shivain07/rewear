import { RequireSession } from "@/features/auth/components/require-session";
import { SellPanel } from "@/features/seller/components/sell-panel";

export default function SellerListingsPage() {
    return (
        <RequireSession>
            <SellPanel section="listings" />
        </RequireSession>
    );
}
