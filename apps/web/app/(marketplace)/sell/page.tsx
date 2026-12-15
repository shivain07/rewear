import { RequireSession } from "@/features/auth/components/require-session";
import { SellPanel } from "@/features/seller/components/sell-panel";

export default function SellPage() {
    return (
        <RequireSession>
            <SellPanel section="overview" />
        </RequireSession>
    );
}
