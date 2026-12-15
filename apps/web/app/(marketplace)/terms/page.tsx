import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/legal-page";
import { TermsOfServiceContent } from "@/features/legal/components/terms-of-service-content";
import { siteLegal } from "@/lib/legal/site";

export const metadata: Metadata = {
    title: "Terms of Service — ReWear",
    description: "Terms governing your use of the ReWear marketplace.",
};

export default function TermsOfServicePage() {
    return (
        <LegalPage title="Terms of Service" effectiveDate={siteLegal.effectiveDate}>
            <TermsOfServiceContent />
        </LegalPage>
    );
}