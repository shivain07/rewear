export function PageSection({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children: React.ReactNode;
}) {
    return (
        <section className="page py-(--space-page)">
            <h1 className="type-title">{title}</h1>
            {description ? (
                <p className="type-body mt-2 max-w-xl text-muted-foreground">
                    {description}
                </p>
            ) : null}
            <div className="mt-8">{children}</div>
        </section>
    );
}
