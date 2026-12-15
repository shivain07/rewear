import { FormAlert } from "@/components/shared/form-alert";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

export function FilterDrawer({
    open,
    onOpenChange,
    children,
    error,
    onClear,
    onApply,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    children: React.ReactNode;
    error?: string | null;
    onClear: () => void;
    onApply: () => void;
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent placement="sheet">
                <DialogHeader className="shrink-0 border-b border-border px-4 py-4 pr-14">
                    <DialogTitle>Filter</DialogTitle>
                    <DialogDescription>
                        Category, buy or rent, size, condition, and price.
                    </DialogDescription>
                </DialogHeader>
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
                    {children}
                    {error ? (
                        <div className="mt-4">
                            <FormAlert message={error} />
                        </div>
                    ) : null}
                </div>
                <div className="flex shrink-0 gap-3 border-t border-border bg-card p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                    <Button type="button" variant="outline" className="flex-1" onClick={onClear}>
                        Clear all
                    </Button>
                    <Button type="button" className="flex-1" onClick={onApply}>
                        Apply filters
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
