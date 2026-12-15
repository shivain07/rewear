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
        <div className="rounded-[10px] border border-border bg-card px-5 py-8">
            <h2 className="text-base font-medium">{title}</h2>
            {description ? (
                <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p>
            ) : null}
            {action ? <div className="pt-4">{action}</div> : null}
        </div>
    );
}
