import Link from "next/link";

import { GetAppLink } from "@/features/pwa/components/get-app-link";
import { appRoutes } from "@/lib/api/endpoints";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-svh bg-background text-foreground">
            <header className="border-b border-border">
                <div className="page flex h-(--header-height) items-center">
                    <Link href={appRoutes.landing} className="type-body font-semibold tracking-tight">
                        ReWear
                    </Link>
                </div>
            </header>
            <main>{children}</main>
            <footer className="border-t border-border">
                <nav
                    className="page flex flex-wrap justify-center gap-x-4 gap-y-1 py-4"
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
            </footer>
        </div>
    );
}
