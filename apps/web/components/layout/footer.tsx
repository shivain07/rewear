export function Footer() {
    return (
        <footer className="mt-auto border-t border-border pb-(--mobile-nav-height) md:pb-0">
            <div className="page flex flex-col gap-1 py-6">
                <p className="type-body font-medium">ReWear</p>
                <p className="type-body text-muted-foreground">
                    A place to find clothes and shoes and talk with the person selling them.
                    Payment stays between you.
                </p>
            </div>
        </footer>
    );
}
