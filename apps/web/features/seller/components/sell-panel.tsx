"use client";

import { EmptyState } from "@/components/shared/empty-state";
import { RoleSwitchButton } from "@/features/auth/components/role-switch-button";
import { SellerWorkspace } from "@/features/seller/components/seller-workspace";
import { useAuthStore } from "@/stores/auth.store";

export function SellPanel() {
    const role = useAuthStore((state) => state.role);

    if (role === "seller") {
        return <SellerWorkspace />;
    }

    if (role === "buyer") {
        return (
            <div className="grid max-w-md gap-4">
                <p className="type-body text-muted-foreground">
                    Selling uses this same account. Switching puts the account into seller mode.
                    There is no separate seller login.
                </p>
                <RoleSwitchButton target="seller" />
            </div>
        );
    }

    return (
        <EmptyState
            title="This account cannot sell"
            description="Admin accounts are not switched into seller mode from here."
        />
    );
}
