import Link from "next/link";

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
        </div>
    );
}
