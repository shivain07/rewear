"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inbox, LayoutDashboard, Plus, Shirt, Store } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";

const items = [
    {
        href: appRoutes.sell,
        label: "Overview",
        shortLabel: "Overview",
        icon: LayoutDashboard,
    },
    {
        href: appRoutes.sellListings,
        label: "My listings",
        shortLabel: "Listings",
        icon: Shirt,
    },
    {
        href: appRoutes.sellRequests,
        label: "Buyer requests",
        shortLabel: "Requests",
        icon: Inbox,
    },
    {
        href: appRoutes.sellProfile,
        label: "Shop profile",
        shortLabel: "Profile",
        icon: Store,
    },
] as const;

function isActive(pathname: string, href: string) {
    if (href === appRoutes.sell) {
        return pathname === appRoutes.sell;
    }

    return pathname === href;
}

export function SellerSidebar({ shopName }: { shopName: string }) {
    const pathname = usePathname();

    return (
        <aside className="hidden lg:block">
            <div className="sticky top-6 grid w-60 gap-6">
                <div className="grid gap-1 px-3">
                    <p className="text-xs font-medium tracking-wide text-muted-foreground">
                        Seller workspace
                    </p>
                    <p className="truncate text-base font-semibold tracking-tight">{shopName}</p>
                </div>
                <nav aria-label="Seller workspace">
                    <ul className="grid gap-1">
                        {items.map((item) => {
                            const active = isActive(pathname, item.href);
                            const Icon = item.icon;

                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        aria-current={active ? "page" : undefined}
                                        className={cn(
                                            "flex min-h-11 items-center gap-2.5 rounded-md px-3 text-sm",
                                            active
                                                ? "bg-secondary font-medium text-foreground"
                                                : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                        )}
                                    >
                                        <Icon className="size-4 shrink-0" aria-hidden />
                                        {item.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
                <Link href={appRoutes.sellNew} className={cn(buttonVariants(), "w-full")}>
                    <Plus />
                    Create listing
                </Link>
            </div>
        </aside>
    );
}

export function SellerMobileNav() {
    const pathname = usePathname();
    const creating = pathname === appRoutes.sellNew;

    return (
        <div className="mb-6 grid gap-3 lg:hidden">
            <nav aria-label="Seller workspace">
                <ul className="grid grid-cols-4 gap-1 rounded-md border border-border bg-card p-1">
                    {items.map((item) => {
                        const active = isActive(pathname, item.href);
                        const Icon = item.icon;

                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "flex min-h-14 flex-col items-center justify-center gap-1 rounded-md px-1 text-center text-[11px] leading-tight",
                                        active
                                            ? "bg-secondary font-medium text-foreground"
                                            : "text-muted-foreground",
                                    )}
                                >
                                    <Icon className="size-4 shrink-0" aria-hidden />
                                    {item.shortLabel}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
            {creating ? null : (
                <Link href={appRoutes.sellNew} className={cn(buttonVariants(), "w-full")}>
                    <Plus />
                    Create listing
                </Link>
            )}
        </div>
    );
}
