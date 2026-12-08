export function EmptyState({
    title,
    description,
    action,
}: {
    title: string;
    description?: string;
    action?: React.ReactNode;
}) {
    return (
        <div className="grid max-w-md gap-2 py-8">
            <h2 className="type-body font-medium">{title}</h2>
            {description ? (
                <p className="type-body text-muted-foreground">{description}</p>
            ) : null}
            {action ? <div className="pt-2">{action}</div> : null}
        </div>
    );
}
