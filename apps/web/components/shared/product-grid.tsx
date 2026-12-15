export function ProductGrid({ children }: { children: React.ReactNode }) {
    return (
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-4 md:gap-y-8 xl:grid-cols-4">
            {children}
        </div>
    );
}
