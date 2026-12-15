"use client";

import { InstallAppDialog } from "@/features/pwa/components/install-app-dialog";

export function GetAppLink() {
    return (
        <InstallAppDialog>
            <button
                type="button"
                className="type-body text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
                Get the app
            </button>
        </InstallAppDialog>
    );
}