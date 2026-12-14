export function PriceDisplay({ amount }: { amount: number }) {
    return (
        <span className="type-body font-medium">
            ₹{amount.toLocaleString("en-IN")}
        </span>
    );
}
