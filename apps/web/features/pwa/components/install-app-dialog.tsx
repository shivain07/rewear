"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { usePwaInstall } from "@/features/pwa/pwa-install-context";
import { brandAssets, brandMeta } from "@/lib/brand/assets";

type InstallAppDialogProps = {
    children: ReactNode;
};

export function InstallAppDialog({ children }: InstallAppDialogProps) {
    const { isStandalone, isIos, canPromptInstall, install } = usePwaInstall();
    const [open, setOpen] = useState(false);
    const [installing, setInstalling] = useState(false);

    const handleInstall = async () => {
        setInstalling(true);
        try {
            await install();
            setOpen(false);
        } finally {
            setInstalling(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className="type-body m-0 inline cursor-pointer border-0 bg-transparent p-0 text-left font-inherit text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <div className="flex items-center gap-3">
                        <Image
                            src={brandAssets.icons.icon192}
                            alt=""
                            width={48}
                            height={48}
                            className="rounded-xl"
                        />
                        <DialogTitle>Get the {brandMeta.name} app</DialogTitle>
                    </div>
                    <DialogDescription>
                        {isStandalone
                            ? "You’re using the installed app. Browse listings and messages from your home screen anytime."
                            : "Install ReWear on your device for quick access—same marketplace, opens in its own window."}
                    </DialogDescription>
                </DialogHeader>

                {!isStandalone ? (
                    <div className="type-body space-y-3 text-foreground">
                        {canPromptInstall ? (
                            <p className="text-muted-foreground">
                                Tap Install below when your browser offers it. You can remove the app
                                later from your device settings.
                            </p>
                        ) : isIos ? (
                            <ol className="list-decimal space-y-2 pl-5 text-muted-foreground">
                                <li>Tap the Share button in Safari.</li>
                                <li>
                                    Choose <span className="text-foreground">Add to Home Screen</span>.
                                </li>
                                <li>Tap Add to confirm.</li>
                            </ol>
                        ) : (
                            <p className="text-muted-foreground">
                                In Chrome or Edge, open the browser menu and look for{" "}
                                <span className="text-foreground">Install app</span> or{" "}
                                <span className="text-foreground">Add to Home screen</span>. On iPhone,
                                use Safari’s Share menu → Add to Home Screen.
                            </p>
                        )}
                    </div>
                ) : null}

                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    {isStandalone ? (
                        <Button type="button" onClick={() => setOpen(false)}>
                            Close
                        </Button>
                    ) : canPromptInstall ? (
                        <>
                            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                                Not now
                            </Button>
                            <Button
                                type="button"
                                disabled={installing}
                                onClick={() => void handleInstall()}
                            >
                                {installing ? "Installing…" : "Install"}
                            </Button>
                        </>
                    ) : (
                        <Button type="button" onClick={() => setOpen(false)}>
                            Got it
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}