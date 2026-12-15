import Link from "next/link";

import { GetAppLink } from "@/features/pwa/components/get-app-link";
import { appRoutes } from "@/lib/api/endpoints";

export function Footer() {
    return (
        <footer className="mt-auto border-t border-border pb-(--mobile-nav-height) md:pb-0">
            <div className="page flex flex-col gap-3 py-6">
                <p className="type-body font-medium">ReWear</p>
                <p className="type-body text-muted-foreground">
                    A place to find clothes and shoes and talk with the person selling them.
                    Payment stays between you.
                </p>
                <nav
                    className="flex flex-wrap items-center gap-x-4 gap-y-1"
                    aria-label="Footer"
                >
                    <GetAppLink />
                    <Link
                        href={appRoutes.privacy}
                        className="type-body text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                        Privacy Policy
                    </Link>
                    <Link
                        href={appRoutes.terms}
                        className="type-body text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                        Terms of Service
                    </Link>
                </nav>
            </div>
        </footer>
    );
}
