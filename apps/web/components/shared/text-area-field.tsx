import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type TextAreaFieldProps = React.ComponentProps<typeof Textarea> & {
    label: string;
    error?: string;
};

export function TextAreaField({ id, label, error, ...props }: TextAreaFieldProps) {
    const errorId = id ? `${id}-error` : undefined;

    return (
        <div className="grid gap-2">
            <Label htmlFor={id}>{label}</Label>
            <Textarea
                id={id}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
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
