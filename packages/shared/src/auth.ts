import { z } from "zod";

export const userRoleSchema = z.enum(["buyer", "seller", "admin"]);

export const registerSchema = z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(255),
    password: z.string().min(8).max(72),
});

export const loginSchema = z.object({
    email: z.string().trim().email().max(255),
    password: z.string().min(1).max(72),
});

export const resendVerificationSchema = z.object({
    email: z.string().trim().email().max(255),
});

export const googleSignInSchema = z.object({
    idToken: z.string().trim().min(1),
});

export const verifyEmailQuerySchema = z.object({
    token: z.string().trim().min(1),
});

export const registerPendingSchema = z.object({
    email: z.string().email(),
});

export const authUserSchema = z.object({
    id: z.string().uuid(),
    name: z.string(),
    email: z.string().email(),
    role: userRoleSchema,
    emailVerifiedAt: z.iso.datetime().nullable(),
    createdAt: z.iso.datetime(),
});

export const authSessionSchema = z.object({
    user: authUserSchema,
    accessToken: z.string(),
});

export type UserRole = z.infer<typeof userRoleSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ResendVerificationInput = z.infer<typeof resendVerificationSchema>;
export type GoogleSignInInput = z.infer<typeof googleSignInSchema>;
export type RegisterPending = z.infer<typeof registerPendingSchema>;
export type AuthUser = z.infer<typeof authUserSchema>;
export type AuthSession = z.infer<typeof authSessionSchema>;
