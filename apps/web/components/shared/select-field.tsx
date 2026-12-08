import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const selectClassName =
    "control w-full min-w-0 border border-input bg-background outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive";

type SelectFieldProps = React.ComponentProps<"select"> & {
    label: string;
    error?: string;
};

export function SelectField({ id, label, error, className, children, ...props }: SelectFieldProps) {
    const errorId = id ? `${id}-error` : undefined;

    return (
        <div className="grid gap-2">
            <Label htmlFor={id}>{label}</Label>
            <select
                id={id}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={cn(selectClassName, className)}
                {...props}
            >
                {children}
            </select>
            {error ? (
                <p id={errorId} className="type-body text-destructive">
                    {error}
                </p>
            ) : null}
        </div>
    );
}
