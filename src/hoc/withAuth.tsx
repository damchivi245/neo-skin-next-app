"use client";

import { useSessionUser } from "@/context/sessionContext";
import { useRouter } from "next/navigation";
import { ComponentType, JSX, useEffect } from "react";
import { toast } from "sonner";
import { CircularProgress } from "@mui/material";

export function withAuth<T extends JSX.IntrinsicAttributes>(
  Component: ComponentType<T>,
  allowedRoles?: string[]
) {
  return function AuthWrapper(props: T) {
    const { data: session, status } = useSessionUser();
    const router = useRouter();

    useEffect(() => {
      if (status === "loading") return;

      if (!session) {
        toast.error("Please login to continue.");
        router.replace("/account");
        return;
      }

      if (allowedRoles && !allowedRoles.includes(session.user.role)) {
        toast.error("You don't have permission.");
        router.replace("/");
        return;
      }
    }, [session, status, router]);

    if (status === "loading" || !session) {
      return (
        <div className="flex items-center justify-center w-full h-screen">
          <CircularProgress size={54} />
        </div>
      );
    }

    return <Component {...props} />;
  };
}
