"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@rewear/shared/auth";

import { Button } from "@/components/ui/button";
import { FormAlert } from "@/components/shared/form-alert";
import { TextField } from "@/components/shared/text-field";
import { AuthDivider } from "@/features/auth/components/auth-divider";
import { AuthSwitch } from "@/features/auth/components/auth-switch";
import { AuthLegalNotice } from "@/features/auth/components/auth-legal-notice";
import { GoogleSignInButton } from "@/features/auth/components/google-sign-in-button";
import { useLogin } from "@/features/auth/hooks/use-login";
import { useResendVerification } from "@/features/auth/hooks/use-resend-verification";
import { appRoutes } from "@/lib/api/endpoints";
import { getApiErrorCode, getApiErrorMessage } from "@/lib/api/error-message";

export function LoginForm() {
    const loginMutation = useLogin();
    const resend = useResendVerification();
    const {
        register,
        handleSubmit,
        getValues,
        formState: { errors },
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const needsVerification =
        loginMutation.isError &&
        getApiErrorCode(loginMutation.error) === "EMAIL_NOT_VERIFIED";

    return (
        <div className="grid min-w-0 gap-4">
            <AuthLegalNotice />
            <GoogleSignInButton />
            <AuthDivider />
            <form
            className="grid min-w-0 gap-4"
            noValidate
            onSubmit={handleSubmit((values) => {
                loginMutation.mutate(values);
            })}
        >
            <TextField
                id="email"
                label="Email"
                type="email"
                autoComplete="email"
                error={errors.email?.message}
                {...register("email")}
            />
            <TextField
                id="password"
                label="Password"
                type="password"
                autoComplete="current-password"
                error={errors.password?.message}
                {...register("password")}
            />
            <FormAlert
                message={
                    loginMutation.isError
                        ? getApiErrorMessage(
                              loginMutation.error,
                              "Unable to log in. Please try again.",
                          )
                        : null
                }
            />
            {needsVerification ? (
                <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    disabled={resend.isPending}
                    onClick={() => {
                        resend.mutate({ email: getValues("email") });
                    }}
                >
                    {resend.isPending ? "Sending..." : "Resend verification email"}
                </Button>
            ) : null}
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
            <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
                {loginMutation.isPending ? "Logging in..." : "Log in"}
            </Button>
            <AuthSwitch
                prompt="New to ReWear?"
                href={appRoutes.register}
                label="Create an account"
            />
            </form>
        </div>
    );
}
