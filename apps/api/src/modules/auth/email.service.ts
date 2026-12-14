import { Resend } from "resend";

import { AuthError } from "./auth.errors.js";

const VERIFY_SUBJECT = "Verify your ReWear email";

function escapeHtml(value: string) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

export async function sendVerificationEmail(input: {
    to: string;
    name: string;
    token: string;
}) {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    const origin = process.env.WEB_ORIGIN || "http://localhost:3000";

    if (!apiKey || !from) {
        throw new AuthError(
            500,
            "Could not send the verification email. Please try again.",
        );
    }

    const link = `${origin}/verify-email?token=${encodeURIComponent(input.token)}`;
    const safeName = escapeHtml(input.name);
    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
        from,
        to: input.to,
        subject: VERIFY_SUBJECT,
        text: `Hi ${input.name},\n\nVerify your ReWear email by opening this link:\n${link}\n\nIf you did not create an account, you can ignore this email.`,
        html: `<p>Hi ${safeName},</p><p>Verify your ReWear email by opening this link:</p><p><a href="${link}">${link}</a></p><p>If you did not create an account, you can ignore this email.</p>`,
    });

    if (error) {
        console.error(error);
        throw new AuthError(
            500,
            "Could not send the verification email. Please try again.",
        );
    }
}
