import type { ReactNode } from "react";

export function LegalPage({
    title,
    effectiveDate,
    children,
}: {
    title: string;
    effectiveDate: string;
    children: ReactNode;
}) {
    return (
        <article className="page py-8 md:py-12">
            <header className="mb-8 max-w-3xl">
                <h1 className="type-panel-title">{title}</h1>
                <p className="type-body mt-2 text-muted-foreground">
                    Effective date: {effectiveDate}
                </p>
            </header>
            <div className="legal-prose max-w-3xl">{children}</div>
        </article>
    );
}