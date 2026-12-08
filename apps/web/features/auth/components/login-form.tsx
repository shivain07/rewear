"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@rewear/shared/auth";

import { Button } from "@/components/ui/button";
import { FormAlert } from "@/components/shared/form-alert";
import { TextField } from "@/components/shared/text-field";
import { AuthSwitch } from "@/features/auth/components/auth-switch";
import { useLogin } from "@/features/auth/hooks/use-login";
import { appRoutes } from "@/lib/api/endpoints";
import { getApiErrorMessage } from "@/lib/api/error-message";

export function LoginForm() {
    const loginMutation = useLogin();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    return (
        <form
            className="grid gap-4"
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
            <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
                {loginMutation.isPending ? "Logging in..." : "Log in"}
            </Button>
            <AuthSwitch
                prompt="New to ReWear?"
                href={appRoutes.register}
                label="Create an account"
            />
        </form>
    );
}
