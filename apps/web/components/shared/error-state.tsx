import { Button } from "@/components/ui/button";

export function ErrorState({
    message,
    onRetry,
}: {
    message: string;
    onRetry?: () => void;
}) {
    return (
        <div className="rounded-[10px] border border-border bg-card px-5 py-6">
            <p role="alert" className="text-sm text-destructive">
                {message}
            </p>
            {onRetry ? (
                <div className="pt-4">
                    <Button type="button" variant="outline" onClick={onRetry}>
                        Try again
                    </Button>
                </div>
            ) : null}
        </div>
    );
}
