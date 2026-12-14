import bcrypt from "bcryptjs";
import { and, desc, eq, gt, sql } from "drizzle-orm";
import { OAuth2Client } from "google-auth-library";
import {
    googleSignInSchema,
    loginSchema,
    registerSchema,
    resendVerificationSchema,
    verifyEmailQuerySchema,
} from "@rewear/shared/auth";

import { db } from "../../infrastructure/database/client.js";
import {
    emailVerificationSendLog,
    emailVerificationTokens,
    refreshSessions,
    users,
} from "../../infrastructure/database/schema.js";
import { AuthError } from "./auth.errors.js";
import { toAuthUser, type AuthUser, type User } from "./auth.types.js";
import {
    generateAccessToken,
    generateRefreshToken,
    getRefreshTokenExpiry,
    hashToken,
} from "./auth.utils.js";
import { assertDeliverableEmail } from "./disposable-email.js";
import { sendVerificationEmail } from "./email.service.js";

const RESEND_COOLDOWN_MS = 60_000;
const VERIFY_EMAIL_HOUR_MS = 60 * 60 * 1000;
const VERIFY_EMAIL_MAX_PER_HOUR = Number(
    process.env.VERIFY_EMAIL_MAX_PER_HOUR || 3,
);
const VERIFY_TTL_HOURS = Number(process.env.EMAIL_VERIFY_TTL_HOURS || 24);

const RESEND_MESSAGE =
    "If that account is waiting for verification, we sent another email.";

export type IssuedSession = {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
};

function verificationExpiry() {
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + VERIFY_TTL_HOURS);
    return expiresAt;
}

async function createRefreshSession(userId: string) {
    const refreshToken = generateRefreshToken();

    await db.insert(refreshSessions).values({
        userId,
        tokenHash: hashToken(refreshToken),
        expiresAt: getRefreshTokenExpiry(),
    });

    return refreshToken;
}

async function issueSession(user: User): Promise<IssuedSession> {
    const refreshToken = await createRefreshSession(user.id);

    return {
        user: toAuthUser(user),
        accessToken: generateAccessToken(user),
        refreshToken,
    };
}

async function latestVerificationToken(userId: string) {
    const [token] = await db
        .select()
        .from(emailVerificationTokens)
        .where(eq(emailVerificationTokens.userId, userId))
        .orderBy(desc(emailVerificationTokens.createdAt))
        .limit(1);

    return token;
}

function isInsideCooldown(createdAt: Date) {
    return Date.now() - createdAt.getTime() < RESEND_COOLDOWN_MS;
}

async function verificationSendsInLastHour(userId: string) {
    const since = new Date(Date.now() - VERIFY_EMAIL_HOUR_MS);

    const [row] = await db
        .select({
            count: sql<number>`cast(count(*) as int)`,
        })
        .from(emailVerificationSendLog)
        .where(
            and(
                eq(emailVerificationSendLog.userId, userId),
                gt(emailVerificationSendLog.sentAt, since),
            ),
        );

    return row?.count ?? 0;
}

async function canSendVerificationEmail(userId: string) {
    const latest = await latestVerificationToken(userId);

    if (latest && isInsideCooldown(latest.createdAt)) {
        return false;
    }

    const sends = await verificationSendsInLastHour(userId);

    return sends < VERIFY_EMAIL_MAX_PER_HOUR;
}

async function storeVerificationToken(userId: string) {
    const rawToken = generateRefreshToken();

    await db
        .delete(emailVerificationTokens)
        .where(eq(emailVerificationTokens.userId, userId));

    await db.insert(emailVerificationTokens).values({
        userId,
        tokenHash: hashToken(rawToken),
        expiresAt: verificationExpiry(),
    });

    return rawToken;
}

async function sendAccountVerification(user: User) {
    const rawToken = await storeVerificationToken(user.id);

    try {
        await sendVerificationEmail({
            to: user.email,
            name: user.name,
            token: rawToken,
        });

        await db.insert(emailVerificationSendLog).values({
            userId: user.id,
        });
    } catch (error) {
        await db
            .delete(emailVerificationTokens)
            .where(eq(emailVerificationTokens.userId, user.id));
        throw error;
    }
}

export async function registerAccount(body: unknown) {
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
        throw new AuthError(
            400,
            "Invalid registration details",
            undefined,
            parsed.error.flatten().fieldErrors,
        );
    }

    const name = parsed.data.name;
    const email = parsed.data.email.toLowerCase();
    const passwordHash = await bcrypt.hash(parsed.data.password, 12);

    assertDeliverableEmail(email);

    const [existing] = await db
        .select()
        .from(users)
        .where(eq(users.email, email))
        .limit(1);

    if (existing?.emailVerifiedAt) {
        throw new AuthError(
            409,
            "An account with this email already exists",
        );
    }

    if (existing) {
        const [updated] = await db
            .update(users)
            .set({
                name,
                passwordHash,
                updatedAt: new Date(),
            })
            .where(eq(users.id, existing.id))
            .returning();

        if (await canSendVerificationEmail(updated.id)) {
            await sendAccountVerification(updated);
        }

        return { email: updated.email };
    }

    const [user] = await db
        .insert(users)
        .values({
            name,
            email,
            passwordHash,
            role: "buyer",
        })
        .returning();

    try {
        await sendAccountVerification(user);
    } catch (error) {
        await db.delete(users).where(eq(users.id, user.id));
        throw error;
    }

    return { email: user.email };
}

export async function verifyEmailAddress(query: unknown) {
    const parsed = verifyEmailQuerySchema.safeParse(query);

    if (!parsed.success) {
        throw new AuthError(
            400,
            "This verification link is invalid or has expired",
        );
    }

    const tokenHash = hashToken(parsed.data.token);
    const now = new Date();

    const verified = await db.transaction(async (tx) => {
        const [token] = await tx
            .select()
            .from(emailVerificationTokens)
            .where(
                and(
                    eq(emailVerificationTokens.tokenHash, tokenHash),
                    gt(emailVerificationTokens.expiresAt, now),
                ),
            )
            .for("update");

        if (!token) {
            return false;
        }

        await tx
            .update(users)
            .set({
                emailVerifiedAt: now,
                updatedAt: now,
            })
            .where(eq(users.id, token.userId));

        await tx
            .delete(emailVerificationTokens)
            .where(eq(emailVerificationTokens.userId, token.userId));

        return true;
    });

    if (!verified) {
        throw new AuthError(
            400,
            "This verification link is invalid or has expired",
        );
    }
}

export async function resendVerificationEmail(body: unknown) {
    const parsed = resendVerificationSchema.safeParse(body);

    if (!parsed.success) {
        throw new AuthError(400, "Invalid email address");
    }

    const email = parsed.data.email.toLowerCase();
    const [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, email))
        .limit(1);

    if (!user || user.emailVerifiedAt) {
        return RESEND_MESSAGE;
    }

    if (await canSendVerificationEmail(user.id)) {
        await sendAccountVerification(user);
    }

    return RESEND_MESSAGE;
}

export async function loginAccount(body: unknown): Promise<IssuedSession> {
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
        throw new AuthError(400, "Invalid login details");
    }

    const email = parsed.data.email.toLowerCase();
    const [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, email))
        .limit(1);

    if (!user?.passwordHash) {
        throw new AuthError(401, "Invalid email or password");
    }

    const passwordMatches = await bcrypt.compare(
        parsed.data.password,
        user.passwordHash,
    );

    if (!passwordMatches) {
        throw new AuthError(401, "Invalid email or password");
    }

    if (!user.emailVerifiedAt) {
        throw new AuthError(
            403,
            "Please verify your email before logging in.",
            "EMAIL_NOT_VERIFIED",
        );
    }

    return issueSession(user);
}

function googleDisplayName(name: string | undefined) {
    const trimmed = name?.trim() ?? "";

    if (trimmed.length >= 2) {
        return trimmed.slice(0, 100);
    }

    return "User";
}

export async function loginWithGoogle(body: unknown): Promise<IssuedSession> {
    const parsed = googleSignInSchema.safeParse(body);

    if (!parsed.success) {
        throw new AuthError(400, "Invalid Google sign-in");
    }

    const clientId = process.env.GOOGLE_CLIENT_ID;

    if (!clientId) {
        throw new AuthError(500, "Google sign-in is not configured");
    }

    const client = new OAuth2Client(clientId);
    let payload: {
        sub?: string;
        email?: string;
        email_verified?: boolean;
        name?: string;
    } | undefined;

    try {
        const ticket = await client.verifyIdToken({
            idToken: parsed.data.idToken,
            audience: clientId,
        });
        payload = ticket.getPayload();
    } catch (error) {
        console.error(error);
        throw new AuthError(401, "Google sign-in failed");
    }

    const email = payload?.email?.toLowerCase();
    const sub = payload?.sub;

    if (!payload?.email_verified || !email || !sub) {
        throw new AuthError(
            400,
            "Google did not provide a verified email address",
        );
    }

    assertDeliverableEmail(email);

    const [bySub] = await db
        .select()
        .from(users)
        .where(eq(users.googleSub, sub))
        .limit(1);

    if (bySub) {
        return issueSession(bySub);
    }

    const [byEmail] = await db
        .select()
        .from(users)
        .where(eq(users.email, email))
        .limit(1);

    if (byEmail) {
        if (byEmail.googleSub && byEmail.googleSub !== sub) {
            throw new AuthError(
                409,
                "An account with this email already exists",
            );
        }

        const [linked] = await db
            .update(users)
            .set({
                googleSub: sub,
                emailVerifiedAt: byEmail.emailVerifiedAt ?? new Date(),
                updatedAt: new Date(),
            })
            .where(eq(users.id, byEmail.id))
            .returning();

        return issueSession(linked);
    }

    const [created] = await db
        .insert(users)
        .values({
            name: googleDisplayName(payload.name),
            email,
            googleSub: sub,
            emailVerifiedAt: new Date(),
            role: "buyer",
        })
        .returning();

    return issueSession(created);
}

export async function rotateRefreshSession(oldToken: string | undefined) {
    if (!oldToken) {
        throw new AuthError(401, "Refresh token missing");
    }

    const oldTokenHash = hashToken(oldToken);

    const result = await db.transaction(async (tx) => {
        const [session] = await tx
            .select()
            .from(refreshSessions)
            .where(eq(refreshSessions.tokenHash, oldTokenHash))
            .for("update");

        if (!session) {
            return { status: "invalid" as const };
        }

        if (session.revokedAt) {
            await tx
                .update(refreshSessions)
                .set({ revokedAt: new Date() })
                .where(eq(refreshSessions.userId, session.userId));

            return { status: "reuse" as const };
        }

        if (session.expiresAt <= new Date()) {
            await tx
                .update(refreshSessions)
                .set({ revokedAt: new Date() })
                .where(eq(refreshSessions.id, session.id));

            return { status: "expired" as const };
        }

        const [user] = await tx
            .select()
            .from(users)
            .where(eq(users.id, session.userId))
            .limit(1);

        if (!user || !user.emailVerifiedAt) {
            return { status: "invalid" as const };
        }

        const newRefreshToken = generateRefreshToken();

        await tx
            .update(refreshSessions)
            .set({ revokedAt: new Date() })
            .where(eq(refreshSessions.id, session.id));

        await tx.insert(refreshSessions).values({
            userId: user.id,
            tokenHash: hashToken(newRefreshToken),
            expiresAt: getRefreshTokenExpiry(),
        });

        return {
            status: "success" as const,
            user,
            newRefreshToken,
        };
    });

    if (result.status !== "success") {
        throw new AuthError(
            401,
            result.status === "reuse"
                ? "Refresh token reuse detected. Please log in again."
                : "Refresh session is invalid. Please log in again.",
            undefined,
            undefined,
            true,
        );
    }

    return {
        user: toAuthUser(result.user),
        accessToken: generateAccessToken(result.user),
        refreshToken: result.newRefreshToken,
    };
}

export async function revokeRefreshSession(refreshToken: string | undefined) {
    if (typeof refreshToken !== "string") {
        return;
    }

    await db
        .update(refreshSessions)
        .set({ revokedAt: new Date() })
        .where(eq(refreshSessions.tokenHash, hashToken(refreshToken)));
}

export async function getAccount(userId: string) {
    const [user] = await db
        .select()
        .from(users)
        .where(eq(users.id, userId))
        .limit(1);

    if (!user) {
        throw new AuthError(404, "User not found");
    }

    return toAuthUser(user);
}

export async function switchRole(userId: string, role: "buyer" | "seller") {
    const [user] = await db
        .update(users)
        .set({
            role,
            updatedAt: new Date(),
        })
        .where(eq(users.id, userId))
        .returning();

    if (!user) {
        throw new AuthError(404, "User not found");
    }

    return {
        user: toAuthUser(user),
        accessToken: generateAccessToken(user),
    };
}
