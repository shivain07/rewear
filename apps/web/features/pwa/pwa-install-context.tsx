"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";

export const PWA_HINT_DISMISS_KEY = "rewear_pwa_hint_dismissed";
const HINT_DISMISS_MS = 14 * 24 * 60 * 60 * 1000;

type BeforeInstallPromptEvent = Event & {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

type PwaInstallContextValue = {
    isStandalone: boolean;
    isIos: boolean;
    canPromptInstall: boolean;
    showMobileHint: boolean;
    install: () => Promise<"accepted" | "dismissed" | "unavailable">;
    dismissMobileHint: () => void;
};

const PwaInstallContext = createContext<PwaInstallContextValue | null>(null);

function readStandalone(): boolean {
    if (typeof window === "undefined") {
        return false;
    }
    const navigatorWithStandalone = window.navigator as Navigator & { standalone?: boolean };
    return (
        window.matchMedia("(display-mode: standalone)").matches ||
        navigatorWithStandalone.standalone === true
    );
}

function readIos(): boolean {
    if (typeof navigator === "undefined") {
        return false;
    }
    return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function readHintDismissed(): boolean {
    try {
        const raw = localStorage.getItem(PWA_HINT_DISMISS_KEY);
        if (!raw) {
            return false;
        }
        const timestamp = Number.parseInt(raw, 10);
        if (Number.isNaN(timestamp)) {
            return false;
        }
        return Date.now() - timestamp < HINT_DISMISS_MS;
    } catch {
        return false;
    }
}

export function PwaInstallProvider({ children }: { children: ReactNode }) {
    const [isStandalone, setIsStandalone] = useState(false);
    const [isIos, setIsIos] = useState(false);
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [hintDismissed, setHintDismissed] = useState(true); // hide until client reads localStorage
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        setIsStandalone(readStandalone());
        setIsIos(readIos());
        setHintDismissed(readHintDismissed());

        const mobileQuery = window.matchMedia("(max-width: 767px)");
        const syncMobile = () => setIsMobile(mobileQuery.matches);
        syncMobile();
        mobileQuery.addEventListener("change", syncMobile);

        const onBeforeInstall = (event: Event) => {
            event.preventDefault();
            setDeferredPrompt(event as BeforeInstallPromptEvent);
        };

        const onInstalled = () => {
            setDeferredPrompt(null);
            setIsStandalone(true);
        };

        window.addEventListener("beforeinstallprompt", onBeforeInstall);
        window.addEventListener("appinstalled", onInstalled);

        return () => {
            mobileQuery.removeEventListener("change", syncMobile);
            window.removeEventListener("beforeinstallprompt", onBeforeInstall);
            window.removeEventListener("appinstalled", onInstalled);
        };
    }, []);

    const dismissMobileHint = useCallback(() => {
        try {
            localStorage.setItem(PWA_HINT_DISMISS_KEY, String(Date.now()));
        } catch {
            // ignore
        }
        setHintDismissed(true);
    }, []);

    const install = useCallback(async () => {
        if (!deferredPrompt) {
            return "unavailable" as const;
        }
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === "accepted") {
            setDeferredPrompt(null);
        }
        return choice.outcome;
    }, [deferredPrompt]);

    const canPromptInstall = deferredPrompt !== null;

    const showMobileHint =
        isMobile && canPromptInstall && !isStandalone && !hintDismissed;

    const value = useMemo(
        () => ({
            isStandalone,
            isIos,
            canPromptInstall,
            showMobileHint,
            install,
            dismissMobileHint,
        }),
        [isStandalone, isIos, canPromptInstall, showMobileHint, install, dismissMobileHint],
    );

    return <PwaInstallContext.Provider value={value}>{children}</PwaInstallContext.Provider>;
}

export function usePwaInstall() {
    const context = useContext(PwaInstallContext);
    if (!context) {
        throw new Error("usePwaInstall must be used within PwaInstallProvider");
    }
    return context;
}