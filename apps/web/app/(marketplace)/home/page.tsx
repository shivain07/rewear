import { RequireSession } from "@/features/auth/components/require-session";
import { HomeDashboard } from "@/features/home/components/home-dashboard";

export default function HomePage() {
    return (
        <RequireSession>
            <HomeDashboard />
        </RequireSession>
    );
}
