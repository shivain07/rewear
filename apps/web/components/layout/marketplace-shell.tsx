"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { InstallHintBanner } from "@/components/pwa/install-hint-banner";
import { CategoryNavigation } from "@/components/layout/category-navigation";
import { Footer } from "@/components/layout/footer";
import { HeaderShortcuts, MobileNavigation } from "@/components/layout/mobile-navigation";
import { SearchBar } from "@/components/layout/search-bar";
import { AccountMenu } from "@/features/auth/components/account-menu";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import { useUiStore } from "@/stores/ui.store";

export function MarketplaceShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const sessionStatus = useAuthStore((state) => state.sessionStatus);
    const mobileSearchOpen = useUiStore((state) => state.mobileSearchOpen);
    const setMobileSearchOpen = useUiStore((state) => state.setMobileSearchOpen);
    const toggleMobileSearch = useUiStore((state) => state.toggleMobileSearch);
    const sellHref = sessionStatus === "authenticated" ? appRoutes.sell : appRoutes.login;

    useEffect(() => {
        setMobileSearchOpen(false);
    }, [pathname, setMobileSearchOpen]);

    return (
        <div className="flex min-h-svh flex-col bg-background text-foreground">
            <header className="sticky top-0 z-40 border-b border-border bg-background">
                <div className="page flex h-(--header-height) items-center gap-3">
                    <Link href={appRoutes.landing} className="type-body font-semibold tracking-tight">
                        ReWear
                    </Link>
                    <div className="hidden min-w-0 flex-1 md:block">
                        <SearchBar id="marketplace-search" className="mx-auto max-w-xl" />
                    </div>
                    <div className="ml-auto flex items-center gap-1">
                        <button
                            type="button"
                            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")}
                            aria-label={mobileSearchOpen ? "Close search" : "Open search"}
                            aria-expanded={mobileSearchOpen}
                            onClick={toggleMobileSearch}
                        >
                            <Search />
                        </button>
                        <HeaderShortcuts />
                        <div className="hidden md:block">
                            <AccountMenu />
                        </div>
                        <Link
                            href={sellHref}
                            className={cn(buttonVariants(), "hidden md:inline-flex")}
                        >
                            Sell
                        </Link>
                    </div>
                </div>
                {mobileSearchOpen ? (
                    <div className="page pb-3 md:hidden">
                        <SearchBar
                            id="marketplace-search-mobile"
                            autoFocus
                            onSubmitted={() => setMobileSearchOpen(false)}
                        />
                    </div>
                ) : null}
                <div className="border-t border-border">
                    <div className="page">
                        <Suspense fallback={<div className="h-10" />}>
                            <CategoryNavigation />
                        </Suspense>
                    </div>
                </div>
            </header>
            <div className="flex-1">{children}</div>
            <Footer />
            <InstallHintBanner />
            <MobileNavigation />
        </div>
    );
}
