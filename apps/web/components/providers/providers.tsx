"use client";

import { GoogleOAuthProvider } from "@react-oauth/google";

import { RegisterServiceWorker } from "@/components/pwa/register-service-worker";
import { QueryProvider } from "@/components/providers/query-provider";
import { useRestoreSession } from "@/features/auth/hooks/use-restore-session";
import { PwaInstallProvider } from "@/features/pwa/pwa-install-context";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  useRestoreSession();

  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const app = (
    <PwaInstallProvider>
      <RegisterServiceWorker />
      <QueryProvider>{children}</QueryProvider>
    </PwaInstallProvider>
  );

  if (!googleClientId) {
    return app;
  }

  return (
    <GoogleOAuthProvider clientId={googleClientId}>{app}</GoogleOAuthProvider>
  );
}
