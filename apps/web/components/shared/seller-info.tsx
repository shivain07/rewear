export function SellerInfo({
    name,
    meta,
}: {
    name: string;
    meta?: string;
}) {
    return (
        <div className="grid gap-1">
            <p className="type-body text-muted-foreground">Seller</p>
            <p className="type-body font-medium">{name}</p>
            {meta ? <p className="type-body text-muted-foreground">{meta}</p> : null}
        </div>
    );
}
