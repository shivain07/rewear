"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { SellerListings } from "@/features/seller/components/seller-listings";
import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";

export function SellerListingsSection() {
    return (
        <div className="grid gap-6">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div className="grid gap-2">
                    <h1 className="type-title">My listings</h1>
                    <p className="type-body max-w-xl text-muted-foreground">
                        Update stock, photos, and details. Archive a listing when you no longer offer it.
                    </p>
                </div>
                <Link
                    href={appRoutes.sellNew}
                    className={cn(buttonVariants(), "hidden lg:inline-flex")}
                >
                    <Plus />
                    Create listing
                </Link>
            </header>
            <SellerListings />
        </div>
    );
}
