"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Button, buttonVariants } from "@/components/ui/button";
import { FormAlert } from "@/components/shared/form-alert";
import { verifyEmail } from "@/features/auth/api/auth";
import { appRoutes } from "@/lib/api/endpoints";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { cn } from "@/lib/utils";

const verifications = new Map<string, Promise<void>>();

function verifyOnce(token: string) {
    const existing = verifications.get(token);

    if (existing) {
        return existing;
    }

    const pending = verifyEmail(token)
        .then(() => undefined)
        .catch((error: unknown) => {
            verifications.delete(token);
            throw error;
        });

    verifications.set(token, pending);

    return pending;
}

export function VerifyEmailPanel() {
    const searchParams = useSearchParams();
    const token = searchParams.get("token");
    const [status, setStatus] = useState<"pending" | "success" | "error">(
        token ? "pending" : "error",
    );
    const [message, setMessage] = useState<string | null>(
        token ? null : "This verification link is invalid or has expired",
    );

    useEffect(() => {
        if (!token) {
            return;
        }

        let active = true;

        verifyOnce(token)
            .then(() => {
                if (active) {
                    setStatus("success");
                    setMessage("Email verified. You can log in.");
                }
            })
            .catch((error: unknown) => {
                if (active) {
                    setStatus("error");
                    setMessage(
                        getApiErrorMessage(
                            error,
                            "This verification link is invalid or has expired",
                        ),
                    );
                }
            });

        return () => {
            active = false;
        };
    }, [token]);

    return (
        <div className="grid gap-4">
            {status === "pending" ? (
                <p className="type-body text-muted-foreground">Verifying your email...</p>
            ) : null}
            <FormAlert message={status === "error" ? message : null} />
            {status === "success" ? (
                <p className="type-body">{message}</p>
            ) : null}
            {status !== "pending" ? (
                <Link
                    href={appRoutes.login}
                    className={cn(buttonVariants(), "w-full")}
                >
                    Go to log in
                </Link>
            ) : (
                <Button type="button" className="w-full" disabled>
                    Verifying...
                </Button>
            )}
        </div>
    );
}
