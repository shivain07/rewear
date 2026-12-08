"use client";

import type { UserRole } from "@rewear/shared/auth";

import { Button } from "@/components/ui/button";
import { useSwitchRole } from "@/features/auth/hooks/use-switch-role";
import { getApiErrorMessage } from "@/lib/api/error-message";

const labels: Record<Exclude<UserRole, "admin">, string> = {
    buyer: "Switch to buying",
    seller: "Switch to selling",
};

export function RoleSwitchButton({
    target,
}: {
    target: Exclude<UserRole, "admin">;
}) {
    const switchRole = useSwitchRole();
    const pending = switchRole.isPending && switchRole.variables === target;

    return (
        <div className="grid gap-2">
            <Button
                type="button"
                disabled={switchRole.isPending}
                onClick={() => switchRole.mutate(target)}
            >
                {pending ? "Switching..." : labels[target]}
            </Button>
            {switchRole.isError && switchRole.variables === target ? (
                <p className="type-body text-destructive" role="alert">
                    {getApiErrorMessage(
                        switchRole.error,
                        "Unable to switch account mode. Please try again.",
                    )}
                </p>
            ) : null}
        </div>
    );
}
