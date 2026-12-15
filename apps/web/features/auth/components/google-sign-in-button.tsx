"use client";

import { useEffect, useRef, useState } from "react";
import { GoogleLogin } from "@react-oauth/google";

import { FormAlert } from "@/components/shared/form-alert";
import { useGoogleSignIn } from "@/features/auth/hooks/use-google-sign-in";
import { getApiErrorMessage } from "@/lib/api/error-message";

const GOOGLE_BTN_MIN = 200;
const GOOGLE_BTN_MAX = 400;

function clampGoogleWidth(px: number) {
    return Math.min(GOOGLE_BTN_MAX, Math.max(GOOGLE_BTN_MIN, Math.floor(px)));
}

export function GoogleSignInButton() {
    const googleSignIn = useGoogleSignIn();
    const containerRef = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(GOOGLE_BTN_MAX);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const update = () => {
            setWidth(clampGoogleWidth(el.getBoundingClientRect().width));
        };

        update();
        const observer = new ResizeObserver(update);
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    if (!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID) {
        return null;
    }

    return (
        <div ref={containerRef} className="auth-google grid w-full min-w-0 gap-3">
            <GoogleLogin
                key={width}
                text="continue_with"
                shape="rectangular"
                width={width}
                onSuccess={(response) => {
                    if (response.credential) {
                        googleSignIn.mutate(response.credential);
                    }
                }}
                onError={() => {
                    googleSignIn.reset();
                }}
            />
            <FormAlert
                message={
                    googleSignIn.isError
                        ? getApiErrorMessage(
                              googleSignIn.error,
                              "Google sign-in failed. Please try again.",
                          )
                        : null
                }
            />
        </div>
    );
}