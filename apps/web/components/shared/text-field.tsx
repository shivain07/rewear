import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type TextFieldProps = React.ComponentProps<typeof Input> & {
    label: string;
    error?: string;
};

export function TextField({ id, label, error, className, ...props }: TextFieldProps) {
    const errorId = id ? `${id}-error` : undefined;

    return (
        <div className="grid gap-2">
            <Label htmlFor={id}>{label}</Label>
            <Input
                id={id}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={className}
                {...props}
            />
            {error ? (
                <p id={errorId} className="type-body text-destructive">
                    {error}
                </p>
            ) : null}
        </div>
    );
}
