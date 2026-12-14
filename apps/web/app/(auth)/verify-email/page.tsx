import { Suspense } from "react";

import { AuthPanel } from "@/components/layout/auth-panel";
import { VerifyEmailPanel } from "@/features/auth/components/verify-email-panel";

export default function VerifyEmailPage() {
    return (
        <AuthPanel
            title="Verify your email"
            description="This confirms the address you used to create your account."
        >
            <Suspense>
                <VerifyEmailPanel />
            </Suspense>
        </AuthPanel>
    );
}
