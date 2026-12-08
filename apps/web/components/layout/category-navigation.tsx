"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { marketplaceCategories } from "@/lib/constants/marketplace";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";

function CategoryLinks({ activeCategory }: { activeCategory: string | null }) {
    return (
        <nav aria-label="Categories" className="flex items-center gap-5 overflow-x-auto py-2">
            <Link
                href={appRoutes.search}
                className={cn(
                    "type-body shrink-0 text-muted-foreground hover:text-foreground",
                    !activeCategory && "font-medium text-foreground",
                )}
            >
                All
            </Link>
            {marketplaceCategories.map((category) => {
                const active = activeCategory === category.query;

                return (
                    <Link
                        key={category.slug}
                        href={`${appRoutes.search}?category=${encodeURIComponent(category.query)}`}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                            "type-body shrink-0 text-muted-foreground hover:text-foreground",
                            active && "font-medium text-foreground",
                        )}
                    >
                        {category.label}
                    </Link>
                );
            })}
        </nav>
    );
}

function CategoryNavigationFromUrl() {
    const searchParams = useSearchParams();

    return <CategoryLinks activeCategory={searchParams.get("category")} />;
}

export function CategoryNavigation() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <CategoryLinks activeCategory={null} />;
    }

    return (
        <Suspense fallback={<CategoryLinks activeCategory={null} />}>
            <CategoryNavigationFromUrl />
        </Suspense>
    );
}
