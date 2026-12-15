"use client";

import { SellerFrame } from "@/features/seller/components/seller-frame";
import { SellerListingsSection } from "@/features/seller/components/seller-listings-section";
import { SellerOverview } from "@/features/seller/components/seller-overview";
import { SellerProfileSection } from "@/features/seller/components/seller-profile-section";
import { SellerRequestsSection } from "@/features/seller/components/seller-requests-section";

export type SellerSection = "overview" | "listings" | "requests" | "profile";

export function SellerWorkspace({ section }: { section: SellerSection }) {
    return (
        <SellerFrame>
            {section === "overview" ? <SellerOverview /> : null}
            {section === "listings" ? <SellerListingsSection /> : null}
            {section === "requests" ? <SellerRequestsSection /> : null}
            {section === "profile" ? <SellerProfileSection /> : null}
        </SellerFrame>
    );
}
