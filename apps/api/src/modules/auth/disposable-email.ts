import mailchecker from "mailchecker";

import { AuthError } from "./auth.errors.js";

export function assertDeliverableEmail(email: string) {
    if (mailchecker.isValid(email.toLowerCase())) {
        return;
    }

    throw new AuthError(
        400,
        "Disposable email addresses are not allowed",
        "DISPOSABLE_EMAIL",
        {
            email: ["Disposable email addresses are not allowed"],
        },
    );
}
