export function PageSection({
    title,
    description,
    children,
    marginTop = 8,
}: {
    title: string;
    description?: string;
    children: React.ReactNode;
    marginTop?: number;
}) {
    return (
        <section className="page py-(--space-page)">
            <h1 className="type-title">{title}</h1>
            {description ? (
                <p className="type-body mt-2 max-w-xl text-muted-foreground">
                    {description}
                </p>
            ) : null}
            <div className={`mt-${marginTop}`}>{children}</div>
        </section>
    );
}
