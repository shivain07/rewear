import Link from "next/link";

import { appRoutes } from "@/lib/api/endpoints";

export function AuthLegalNotice() {
    return (
        <p className="type-body text-center text-muted-foreground">
            By continuing, you agree to our{" "}
            <Link href={appRoutes.terms} className="text-foreground underline underline-offset-2">
                Terms of Service
            </Link>{" "}
            and{" "}
            <Link
                href={appRoutes.privacy}
                className="text-foreground underline underline-offset-2"
            >
                Privacy Policy
            </Link>
            .
        </p>
    );
}