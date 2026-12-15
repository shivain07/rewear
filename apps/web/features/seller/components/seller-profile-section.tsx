"use client";

import { SellerProfileForm } from "@/features/seller/components/seller-profile-form";
import { useSellerShop } from "@/features/seller/components/seller-frame";

export function SellerProfileSection() {
    const profile = useSellerShop();

    return (
        <div className="mx-auto grid w-full max-w-lg gap-6">
            <header className="grid gap-2">
                <h1 className="type-title">Shop profile</h1>
                <p className="type-body text-muted-foreground">
                    Shop name, bio, and location shown with your listings.
                </p>
            </header>
            <div className="surface p-4 sm:p-6">
                <SellerProfileForm key={profile.updatedAt} profile={profile} />
            </div>
        </div>
    );
}
