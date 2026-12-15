"use client";

import { useEffect } from "react";

export function RegisterServiceWorker() {
    useEffect(() => {
        if (process.env.NODE_ENV !== "production") {
            return;
        }
        if (!("serviceWorker" in navigator)) {
            return;
        }

        const register = async () => {
            try {
                await navigator.serviceWorker.register("/sw.js", { scope: "/" });
            } catch {
                // Install prompt may still work on some browsers; avoid breaking the app.
            }
        };

        void register();

        const onFocus = () => {
            void navigator.serviceWorker.getRegistration().then((registration) => {
                void registration?.update();
            });
        };

        window.addEventListener("focus", onFocus);
        return () => window.removeEventListener("focus", onFocus);
    }, []);

    return null;
}