"use client";

import { Button } from "@/components/ui/button";
import { usePwaInstall } from "@/features/pwa/pwa-install-context";

export function InstallHintBanner() {
    const { showMobileHint, dismissMobileHint, install } = usePwaInstall();

    if (!showMobileHint) {
        return null;
    }

    const handleInstall = () => {
        void install().then((outcome) => {
            if (outcome === "accepted" || outcome === "dismissed") {
                dismissMobileHint();
            }
        });
    };

    return (
        <div
            role="region"
            aria-label="Install app"
            className="fixed inset-x-0 bottom-(--mobile-nav-height) z-30 border-t border-border bg-background/95 px-4 py-2 backdrop-blur-sm md:hidden"
        >
            <div className="page flex items-center justify-between gap-3">
                <p className="type-body min-w-0 text-sm text-foreground">
                    <span className="font-medium">Install ReWear</span>
                    <span className="text-muted-foreground"> · quick access from your home screen</span>
                </p>
                <div className="flex shrink-0 items-center gap-1">
                    <Button type="button" variant="ghost" size="sm" onClick={dismissMobileHint}>
                        Not now
                    </Button>
                    <Button type="button" size="sm" onClick={handleInstall}>
                        Install
                    </Button>
                </div>
            </div>
        </div>
    );
}