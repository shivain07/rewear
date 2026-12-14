export function AuthPanel({
    title,
    description,
    children,
}: {
    title: string;
    description: string;
    children: React.ReactNode;
}) {
    return (
        <section className="auth-frame">
            <div className="surface p-(--space-panel)">
                <h1 className="type-panel-title">{title}</h1>
                <p className="type-body mt-2 text-muted-foreground">{description}</p>
                <div className="mt-6">{children}</div>
            </div>
        </section>
    );
}
