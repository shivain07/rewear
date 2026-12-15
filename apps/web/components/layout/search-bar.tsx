"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

import { appRoutes } from "@/lib/api/endpoints";
import { cn } from "@/lib/utils";

const keptFilterKeys = [
    "category",
    "size",
    "condition",
    "listingType",
    "minPrice",
    "maxPrice",
    "sort",
] as const;

export function SearchBar({
    id,
    className,
    autoFocus = false,
    onSubmitted,
}: {
    id: string;
    className?: string;
    autoFocus?: boolean;
    onSubmitted?: () => void;
}) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const urlQuery = searchParams.get("q") ?? "";
    const [query, setQuery] = useState(urlQuery);

    useEffect(() => {
        setQuery(urlQuery);
    }, [urlQuery]);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const value = query.trim();
        const next = new URLSearchParams();

        for (const key of keptFilterKeys) {
            const current = searchParams.get(key);
            if (current) {
                next.set(key, current);
            }
        }

        if (value) {
            next.set("q", value);
        }

        const queryString = next.toString();
        router.push(queryString ? `${appRoutes.search}?${queryString}` : appRoutes.search);
        onSubmitted?.();
    }

    return (
        <form onSubmit={submit} className={cn("relative", className)} role="search">
            <label htmlFor={id} className="sr-only">
                Search listings
            </label>
            <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
            />
            <input
                id={id}
                value={query}
                autoFocus={autoFocus}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search clothes and shoes"
                maxLength={100}
                className="control w-full border border-input bg-card pr-3 pl-9 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
        </form>
    );
}
