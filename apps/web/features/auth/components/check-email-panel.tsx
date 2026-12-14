"use client";

import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { FormAlert } from "@/components/shared/form-alert";
import { useResendVerification } from "@/features/auth/hooks/use-resend-verification";
import { getApiErrorMessage } from "@/lib/api/error-message";

export function CheckEmailPanel() {
    const searchParams = useSearchParams();
    const email = searchParams.get("email") ?? "";
    const resend = useResendVerification();

    return (
        <div className="grid gap-4">
            <p className="type-body">
                {email
                    ? `We sent a verification link to ${email}. Open it, then log in.`
                    : "We sent a verification link. Open it, then log in."}
            </p>
            {resend.isSuccess ? (
                <p className="type-body text-muted-foreground">
                    {resend.data.message ??
                        "If that account is waiting for verification, we sent another email."}
                </p>
            ) : null}
            <FormAlert
                message={
                    resend.isError
                        ? getApiErrorMessage(
                              resend.error,
                              "Unable to resend the verification email.",
                          )
                        : null
                }
            />
            <Button
                type="button"
                variant="outline"
                className="w-full"
                disabled={!email || resend.isPending}
                onClick={() => {
                    resend.mutate({ email });
                }}
            >
                {resend.isPending ? "Sending..." : "Resend email"}
            </Button>
        </div>
    );
}
