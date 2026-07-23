"use client";

import { SessionProvider } from "next-auth/react";

export function ProvidersWrapper({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
