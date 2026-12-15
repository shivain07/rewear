"use client";

import { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import type { SellerProfile } from "@rewear/shared/sellers";

import { ErrorState } from "@/components/shared/error-state";
import { SellerProfileForm } from "@/features/seller/components/seller-profile-form";
import { SellerMobileNav, SellerSidebar } from "@/features/seller/components/seller-nav";
import { getMySellerProfile } from "@/features/seller/api/seller";
import { getApiErrorMessage, isApiStatus } from "@/lib/api/error-message";

const SellerShopContext = createContext<SellerProfile | null>(null);

export function useSellerShop() {
    const profile = useContext(SellerShopContext);

    if (!profile) {
        throw new Error("useSellerShop must be used inside SellerFrame");
    }

    return profile;
}

export function SellerFrame({ children }: { children: React.ReactNode }) {
    const profileQuery = useQuery({
        queryKey: ["seller", "profile"],
        queryFn: getMySellerProfile,
        retry: (failureCount, error) => !isApiStatus(error, 404) && failureCount < 2,
    });
    const profileMissing = profileQuery.isError && isApiStatus(profileQuery.error, 404);
    const profile = profileQuery.data?.data;

    if (profileQuery.isLoading) {
        return (
            <section className="page py-(--space-page)">
                <p className="type-body text-muted-foreground">Loading your shop…</p>
            </section>
        );
    }

    if (profileMissing) {
        return (
            <section className="page py-(--space-page)">
                <div className="mx-auto grid w-full max-w-lg gap-4">
                    <div className="grid gap-2">
                        <h1 className="type-title">Create your shop</h1>
                        <p className="type-body text-muted-foreground">
                            A shop profile is required before you can publish listings.
                        </p>
                    </div>
                    <div className="surface p-4 sm:p-6">
                        <SellerProfileForm />
                    </div>
                </div>
            </section>
        );
    }

    if (profileQuery.isError || !profile) {
        return (
            <section className="page py-(--space-page)">
                <ErrorState
                    message={getApiErrorMessage(profileQuery.error, "Unable to load your shop profile.")}
                    onRetry={() => profileQuery.refetch()}
                />
            </section>
        );
    }

    return (
        <SellerShopContext.Provider value={profile}>
            <section className="page py-(--space-page)">
                <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-10">
                    <SellerSidebar shopName={profile.shopName} />
                    <div className="min-w-0">
                        <SellerMobileNav />
                        {children}
                    </div>
                </div>
            </section>
        </SellerShopContext.Provider>
    );
}
