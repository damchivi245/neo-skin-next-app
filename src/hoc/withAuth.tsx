"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ComponentType, JSX, useEffect } from "react";

export function withAuth<T extends JSX.IntrinsicAttributes>(
  Component: ComponentType<T>,
  allowedRoles?: string[]
) {
  return function AuthWrapper(props: T) {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
      if (status === "loading") return;

      if (!session) {
        router.replace("/account");
        return;
      }

      if (allowedRoles && !allowedRoles.includes(session.user.role)) {
        router.replace("/unauthorized");
        return;
      }
    }, [session, status, router]);

    if (status === "loading" || !session) {
      return <div>Loading...</div>;
    }

    return <Component {...props} />;
  };
}
