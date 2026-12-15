"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";

export function ProductCardLink({
    href,
    children,
    className,
}: {
    href: string;
    children: ReactNode;
    className: string;
}) {
    function handleClick(event: MouseEvent<HTMLAnchorElement>) {
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            !window.matchMedia("(min-width: 768px)").matches
        ) {
            return;
        }

        event.preventDefault();
        window.open(href, "_blank", "noopener,noreferrer");
    }

    return (
        <Link href={href} className={className} onClick={handleClick}>
            {children}
            <span className="sr-only"> (opens in a new tab on desktop)</span>
        </Link>
    );
}
