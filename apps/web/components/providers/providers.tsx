"use client";

import { GoogleOAuthProvider } from "@react-oauth/google";

import { QueryProvider } from "@/components/providers/query-provider";
import { useRestoreSession } from "@/features/auth/hooks/use-restore-session";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  useRestoreSession();

  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const app = <QueryProvider>{children}</QueryProvider>;

  if (!googleClientId) {
    return app;
  }

  return (
    <GoogleOAuthProvider clientId={googleClientId}>{app}</GoogleOAuthProvider>
  );
}
