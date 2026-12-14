export function AuthDivider() {
    if (!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID) {
        return null;
    }

    return (
        <div className="type-body text-muted-foreground grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <span className="bg-border h-px" />
            or
            <span className="bg-border h-px" />
        </div>
    );
}
