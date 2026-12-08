import type { AuthUser } from "@rewear/shared/auth";

import type { users } from "../../infrastructure/database/schema.js";

export type { AuthUser };

export type User = typeof users.$inferSelect;

export type AuthContext = {
    userId: string;
    role: User["role"];
};

export function toAuthUser(user: User): AuthUser {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt.toISOString(),
    };
}