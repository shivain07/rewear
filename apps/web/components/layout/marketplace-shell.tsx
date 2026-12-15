"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Search } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { InstallHintBanner } from "@/components/pwa/install-hint-banner";
import { CategoryNavigation } from "@/components/layout/category-navigation";
import { Footer } from "@/components/layout/footer";
import { HeaderShortcuts, MobileNavigation } from "@/components/layout/mobile-navigation";
import { SearchBar } from "@/components/layout/search-bar";
import { AccountMenu } from "@/features/auth/components/account-menu";
import { useSwitchRole } from "@/features/auth/hooks/use-switch-role";
import { BrandLink } from "@/components/layout/brand-link";
import { appRoutes } from "@/lib/api/endpoints";
import { getApiErrorMessage } from "@/lib/api/error-message";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import { useUiStore } from "@/stores/ui.store";

export function MarketplaceShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const sessionStatus = useAuthStore((state) => state.sessionStatus);
    const mobileSearchOpen = useUiStore((state) => state.mobileSearchOpen);
    const setMobileSearchOpen = useUiStore((state) => state.setMobileSearchOpen);
    const toggleMobileSearch = useUiStore((state) => state.toggleMobileSearch);
    const switchRole = useSwitchRole();
    const signedIn = sessionStatus === "authenticated";
    const isSelling = pathname === appRoutes.sell || pathname.startsWith(`${appRoutes.sell}/`);
    const sellHref = signedIn ? appRoutes.sell : appRoutes.login;
    const favouritesHref = signedIn ? appRoutes.favourites : appRoutes.login;

    useEffect(() => {
        setMobileSearchOpen(false);
    }, [pathname, setMobileSearchOpen]);

    return (
        <div className="flex min-h-svh flex-col overflow-x-clip bg-background text-foreground">
            <header className="sticky top-0 z-40 border-b border-border bg-card">
                <div className="page flex h-(--header-height) items-center gap-2 sm:gap-3">
                    <BrandLink />
                    <div className="hidden min-w-0 flex-1 md:block">
                        <Suspense fallback={<div className="mx-auto h-(--control-height) max-w-2xl" />}>
                            <SearchBar id="marketplace-search" className="mx-auto max-w-2xl" />
                        </Suspense>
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
                        <Link
                            href={favouritesHref}
                            aria-label="Favourites"
                            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")}
                        >
                            <Heart />
                        </Link>
                        <HeaderShortcuts />
                        <div className="hidden md:block">
                            <AccountMenu />
                        </div>
                        {isSelling ? (
                            <div className="hidden md:grid">
                                <Button
                                    type="button"
                                    disabled={switchRole.isPending}
                                    onClick={() =>
                                        switchRole.mutate("buyer", {
                                            onSuccess: () => router.push(appRoutes.home),
                                        })
                                    }
                                >
                                    {switchRole.isPending ? "Switching..." : "Buy"}
                                </Button>
                                {switchRole.isError ? (
                                    <p className="type-body text-destructive" role="alert">
                                        {getApiErrorMessage(
                                            switchRole.error,
                                            "Unable to switch account mode. Please try again.",
                                        )}
                                    </p>
                                ) : null}
                            </div>
                        ) : (
                            <Link
                                href={sellHref}
                                className={cn(buttonVariants(), "hidden md:inline-flex")}
                            >
                                Sell
                            </Link>
                        )}
                    </div>
                </div>
                {mobileSearchOpen ? (
                    <div className="page pb-3 md:hidden">
                        <Suspense fallback={<div className="h-(--control-height)" />}>
                            <SearchBar
                                id="marketplace-search-mobile"
                                autoFocus
                                onSubmitted={() => setMobileSearchOpen(false)}
                            />
                        </Suspense>
                    </div>
                ) : null}
                {!isSelling ? (
                    <div className="border-t border-border">
                        <div className="page">
                            <Suspense fallback={<div className="h-10" />}>
                                <CategoryNavigation />
                            </Suspense>
                        </div>
                    </div>
                ) : null}
            </header>
            <div className="flex-1">{children}</div>
            <Footer />
            <InstallHintBanner />
            <MobileNavigation />
        </div>
    );
}
