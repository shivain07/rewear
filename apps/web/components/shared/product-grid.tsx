export function ProductGrid({ children }: { children: React.ReactNode }) {
    return (
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {children}
        </div>
    );
}
