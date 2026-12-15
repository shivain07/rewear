import { cn } from "@/lib/utils";

export function SearchHeader({
    title,
    summary,
    className,
}: {
    title: string;
    summary?: string;
    className?: string;
}) {
    return (
        <div className={cn("min-w-0", className)}>
            <h1 className="line-clamp-2 text-lg font-semibold tracking-tight text-foreground md:text-xl">
                {title}
            </h1>
            {summary ? (
                <p className="mt-1 text-sm text-muted-foreground">{summary}</p>
            ) : null}
        </div>
    );
}
