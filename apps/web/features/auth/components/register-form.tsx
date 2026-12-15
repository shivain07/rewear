"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterInput } from "@rewear/shared/auth";

import { Button } from "@/components/ui/button";
import { FormAlert } from "@/components/shared/form-alert";
import { TextField } from "@/components/shared/text-field";
import { AuthDivider } from "@/features/auth/components/auth-divider";
import { AuthSwitch } from "@/features/auth/components/auth-switch";
import { AuthLegalNotice } from "@/features/auth/components/auth-legal-notice";
import { GoogleSignInButton } from "@/features/auth/components/google-sign-in-button";
import { useRegister } from "@/features/auth/hooks/use-register";
import { appRoutes } from "@/lib/api/endpoints";
import { getApiErrorMessage } from "@/lib/api/error-message";

export function RegisterForm() {
    const registerMutation = useRegister();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterInput>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
        },
    });

    return (
        <div className="grid min-w-0 gap-4">
            <AuthLegalNotice />
            <GoogleSignInButton />
            <AuthDivider />
            <form
            className="grid min-w-0 gap-4"
            noValidate
            onSubmit={handleSubmit((values) => {
                registerMutation.mutate(values);
            })}
        >
            <TextField
                id="name"
                label="Name"
                autoComplete="name"
                error={errors.name?.message}
                {...register("name")}
            />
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
                autoComplete="new-password"
                error={errors.password?.message}
                {...register("password")}
            />
            <FormAlert
                message={
                    registerMutation.isError
                        ? getApiErrorMessage(
                              registerMutation.error,
                              "Unable to create your account. Please try again.",
                          )
                        : null
                }
            />
            <Button
                type="submit"
                className="w-full"
                disabled={registerMutation.isPending}
            >
                {registerMutation.isPending ? "Creating account..." : "Create account"}
            </Button>
            <AuthSwitch
                prompt="Already have an account?"
                href={appRoutes.login}
                label="Log in"
            />
            </form>
        </div>
    );
}
