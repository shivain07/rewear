import type { RequestHandler } from "express";

import { AuthError } from "./auth.errors.js";
import {
    REFRESH_COOKIE_NAME,
    clearRefreshCookie,
    setRefreshCookie,
} from "./auth.cookies.js";
import {
    getAccount,
    loginAccount,
    loginWithGoogle,
    registerAccount,
    resendVerificationEmail,
    revokeRefreshSession,
    rotateRefreshSession,
    switchRole,
    verifyEmailAddress,
} from "./auth.service.js";
import type { AuthContext } from "./auth.types.js";

function sendAuthError(
    res: Parameters<RequestHandler>[1],
    error: AuthError,
) {
    if (error.clearCookie) {
        clearRefreshCookie(res);
    }

    res.status(error.status).json({
        success: false,
        message: error.message,
        ...(error.code ? { code: error.code } : {}),
        ...(error.errors ? { errors: error.errors } : {}),
    });
}

async function run(
    res: Parameters<RequestHandler>[1],
    next: Parameters<RequestHandler>[2],
    action: () => Promise<void>,
) {
    try {
        await action();
    } catch (error) {
        if (error instanceof AuthError) {
            sendAuthError(res, error);
            return;
        }

        next(error);
    }
}

function sessionBody(session: {
    user: unknown;
    accessToken: string;
}) {
    return {
        success: true as const,
        data: {
            user: session.user,
            accessToken: session.accessToken,
        },
    };
}

export const registerController: RequestHandler = (req, res, next) =>
    run(res, next, async () => {
        const pending = await registerAccount(req.body);

        res.status(201).json({
            success: true,
            data: pending,
            message: "Check your email to verify your account",
        });
    });

export const verifyEmailController: RequestHandler = (req, res, next) =>
    run(res, next, async () => {
        await verifyEmailAddress(req.query);

        res.json({
            success: true,
            message: "Email verified. You can log in.",
        });
    });

export const resendVerificationController: RequestHandler = (req, res, next) =>
    run(res, next, async () => {
        const message = await resendVerificationEmail(req.body);

        res.json({
            success: true,
            message,
        });
    });

export const loginController: RequestHandler = (req, res, next) =>
    run(res, next, async () => {
        const session = await loginAccount(req.body);
        setRefreshCookie(res, session.refreshToken);
        res.json(sessionBody(session));
    });

export const googleController: RequestHandler = (req, res, next) =>
    run(res, next, async () => {
        const session = await loginWithGoogle(req.body);
        setRefreshCookie(res, session.refreshToken);
        res.json(sessionBody(session));
    });

export const refreshController: RequestHandler = (req, res, next) =>
    run(res, next, async () => {
        const oldToken = req.cookies?.[REFRESH_COOKIE_NAME];
        const session = await rotateRefreshSession(
            typeof oldToken === "string" ? oldToken : undefined,
        );

        setRefreshCookie(res, session.refreshToken);
        res.json(sessionBody(session));
    });

export const logoutController: RequestHandler = (req, res, next) =>
    run(res, next, async () => {
        const refreshToken = req.cookies?.[REFRESH_COOKIE_NAME];

        await revokeRefreshSession(
            typeof refreshToken === "string" ? refreshToken : undefined,
        );
        clearRefreshCookie(res);

        res.json({
            success: true,
            message: "Logged out successfully",
        });
    });

export const meController: RequestHandler = (req, res, next) =>
    run(res, next, async () => {
        const auth = res.locals.auth as AuthContext;
        const user = await getAccount(auth.userId);

        res.json({
            success: true,
            data: user,
        });
    });

export const becomeSellerController: RequestHandler = (_req, res, next) =>
    run(res, next, async () => {
        const auth = res.locals.auth as AuthContext;
        const session = await switchRole(auth.userId, "seller");

        res.json(sessionBody(session));
    });

export const becomeBuyerController: RequestHandler = (_req, res, next) =>
    run(res, next, async () => {
        const auth = res.locals.auth as AuthContext;
        const session = await switchRole(auth.userId, "buyer");

        res.json(sessionBody(session));
    });
