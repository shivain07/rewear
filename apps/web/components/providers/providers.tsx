"use client";

import { QueryProvider } from "@/components/providers/query-provider";
import { useRestoreSession } from "@/features/auth/hooks/use-restore-session";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  useRestoreSession();

  return <QueryProvider>{children}</QueryProvider>;
}
