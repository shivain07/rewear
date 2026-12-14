"use client";

import { Button } from "@/components/ui/button";
import { roleLabels } from "@/features/auth/labels";
import { RoleSwitchButton } from "@/features/auth/components/role-switch-button";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { useAuthStore } from "@/stores/auth.store";

function formatJoined(value: string) {
    return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(value));
}

export function ProfilePanel() {
    const user = useAuthStore((state) => state.user);
    const logout = useLogout();

    if (!user) {
        return null;
    }

    return (
        <div className="grid max-w-lg gap-8">
            <dl className="grid gap-4">
                <div>
                    <dt className="type-body text-muted-foreground">Name</dt>
                    <dd className="type-body mt-1 font-medium">{user.name}</dd>
                </div>
                <div>
                    <dt className="type-body text-muted-foreground">Email</dt>
                    <dd className="type-body mt-1 font-medium">{user.email}</dd>
                </div>
                <div>
                    <dt className="type-body text-muted-foreground">Mode</dt>
                    <dd className="type-body mt-1 font-medium">{roleLabels[user.role]}</dd>
                </div>
                <div>
                    <dt className="type-body text-muted-foreground">Joined</dt>
                    <dd className="type-body mt-1 font-medium">{formatJoined(user.createdAt)}</dd>
                </div>
            </dl>
            {user.role === "buyer" ? <RoleSwitchButton target="seller" /> : null}
            {user.role === "seller" ? <RoleSwitchButton target="buyer" /> : null}
            <div className="grid gap-2">
                <Button
                    type="button"
                    variant="outline"
                    disabled={logout.isPending}
                    onClick={() => logout.mutate()}
                >
                    {logout.isPending ? "Logging out..." : "Log out"}
                </Button>
                {logout.isError ? (
                    <p className="type-body text-destructive" role="alert">
                        {getApiErrorMessage(logout.error, "Unable to log out. Please try again.")}
                    </p>
                ) : null}
            </div>
        </div>
    );
}
