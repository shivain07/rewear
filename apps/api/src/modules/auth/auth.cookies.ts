import type { Response } from "express";

import { getRefreshTokenExpiry } from "./auth.utils.js";

export const REFRESH_COOKIE_NAME = "rewear_refresh_token";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/api/auth",
};

export function setRefreshCookie(res: Response, token: string) {
    res.cookie(REFRESH_COOKIE_NAME, token, {
        ...cookieOptions,
        expires: getRefreshTokenExpiry(),
    });
}

export function clearRefreshCookie(res: Response) {
    res.clearCookie(REFRESH_COOKIE_NAME, cookieOptions);
}
