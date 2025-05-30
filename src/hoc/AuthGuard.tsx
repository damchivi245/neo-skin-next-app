"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const hasRedirected = useRef(false);

  useEffect(() => {
    if (!hasRedirected.current && status === "authenticated") {
      if (session?.user?.role !== "admin") {
        hasRedirected.current = true;
        router.replace("/"); // redirect client nếu không phải admin
      }
    }
  }, [session, status, router]);

  if (status === "loading") return null;

  return <>{children}</>;
}
