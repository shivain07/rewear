import { Button } from "@/components/ui/button";

export function ErrorState({
    message,
    onRetry,
}: {
    message: string;
    onRetry?: () => void;
}) {
    return (
        <div className="grid gap-3 py-4">
            <p role="alert" className="type-body text-destructive">
                {message}
            </p>
            {onRetry ? (
                <div>
                    <Button type="button" variant="outline" onClick={onRetry}>
                        Try again
                    </Button>
                </div>
            ) : null}
        </div>
    );
}
