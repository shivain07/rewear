"use client";

import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { RoleSwitchButton } from "@/features/auth/components/role-switch-button";
import { ListingForm } from "@/features/seller/components/listing-form";
import { SellerFrame } from "@/features/seller/components/seller-frame";
import { appRoutes } from "@/lib/api/endpoints";
import { useAuthStore } from "@/stores/auth.store";

export function NewListingPanel() {
    const role = useAuthStore((state) => state.role);

    if (role === "buyer") {
        return (
            <section className="page py-(--space-page)">
                <div className="grid max-w-md gap-4">
                    <h1 className="type-title">New listing</h1>
                    <p className="type-body text-muted-foreground">
                        Selling uses this same account. Switching puts the account into seller mode.
                        There is no separate seller login.
                    </p>
                    <RoleSwitchButton target="seller" />
                </div>
            </section>
        );
    }

    if (role !== "seller") {
        return (
            <section className="page py-(--space-page)">
                <EmptyState
                    title="This account cannot sell"
                    description="Admin accounts are not switched into seller mode from here."
                />
            </section>
        );
    }

    return (
        <SellerFrame>
            <div className="mx-auto grid w-full max-w-2xl gap-6">
                <Link
                    href={appRoutes.sell}
                    className="type-body w-fit text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                    Back to overview
                </Link>
                <header className="grid gap-2">
                    <h1 className="type-title">New listing</h1>
                    <p className="type-body text-muted-foreground">
                        Prices are whole rupees. Photos are added after the listing is saved.
                    </p>
                </header>
                <div className="surface p-4 sm:p-6">
                    <ListingForm />
                </div>
            </div>
        </SellerFrame>
    );
}
