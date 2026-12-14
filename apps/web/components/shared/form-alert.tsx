export function FormAlert({ message }: { message?: string | null }) {
    if (!message) {
        return null;
    }

    return (
        <p role="alert" className="type-body text-destructive">
            {message}
        </p>
    );
}
