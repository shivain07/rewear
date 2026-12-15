import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/legal-page";
import { PrivacyPolicyContent } from "@/features/legal/components/privacy-policy-content";
import { siteLegal } from "@/lib/legal/site";

export const metadata: Metadata = {
    title: "Privacy Policy — ReWear",
    description: "How ReWear collects, uses, and protects your information.",
};

export default function PrivacyPolicyPage() {
    return (
        <LegalPage title="Privacy Policy" effectiveDate={siteLegal.effectiveDate}>
            <PrivacyPolicyContent />
        </LegalPage>
    );
}