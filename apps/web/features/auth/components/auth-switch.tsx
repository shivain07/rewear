import Link from "next/link";

export function AuthSwitch({
    prompt,
    href,
    label,
}: {
    prompt: string;
    href: string;
    label: string;
}) {
    return (
        <p className="type-body text-center text-muted-foreground">
            {prompt}{" "}
            <Link href={href} className="font-medium text-foreground underline-offset-4 hover:underline">
                {label}
            </Link>
        </p>
    );
}
