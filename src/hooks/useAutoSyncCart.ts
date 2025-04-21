"use client";

import useCartStore from "@/store/cartStore";
import { useSession } from "next-auth/react";
import { useEffect } from "react";

export default function SyncCart() {
  const { data: session, status } = useSession();
  const syncCartAfterLogin = useCartStore((state) => state.syncCartAfterLogin);
  const resetCartSync = useCartStore((state) => state.resetCartSync);
  const isCartSynced = useCartStore((state) => state.isCartSynced);

  useEffect(() => {
    if (session?.user?.id && !isCartSynced) {
      syncCartAfterLogin(session.user.id);
    }
    if (status === "unauthenticated") {
      resetCartSync(); // logout -> reset lại flag
    }
  }, [session, status, isCartSynced, syncCartAfterLogin, resetCartSync]);

  return null;
}
