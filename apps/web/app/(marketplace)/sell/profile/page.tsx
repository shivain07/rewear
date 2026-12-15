import { RequireSession } from "@/features/auth/components/require-session";
import { SellPanel } from "@/features/seller/components/sell-panel";

export default function SellerProfilePage() {
    return (
        <RequireSession>
            <SellPanel section="profile" />
        </RequireSession>
    );
}
