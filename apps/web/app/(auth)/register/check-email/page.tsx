import { Suspense } from "react";

import { AuthPanel } from "@/components/layout/auth-panel";
import { CheckEmailPanel } from "@/features/auth/components/check-email-panel";

export default function CheckEmailPage() {
    return (
        <AuthPanel
            title="Check your email"
            description="Your account stays inactive until you verify the address."
        >
            <Suspense>
                <CheckEmailPanel />
            </Suspense>
        </AuthPanel>
    );
}
