"use client";

import { useLocalAddressStore } from "@/store/addressStore";
import useCartStore from "@/store/cartStore";
import { useSession } from "next-auth/react";
import { useEffect } from "react";

export default function SyncCart() {
  const { data: session, status } = useSession();
  const syncCartAfterLogin = useCartStore((state) => state.syncCartAfterLogin);
  const resetCartSync = useCartStore((state) => state.resetCartSync);
  const resetAddressesSync = useLocalAddressStore(
    (state) => state.resetAddressesSync
  );

  const isCartSynced = useCartStore((state) => state.isCartSynced);

  useEffect(() => {
    if (session?.user?.id && !isCartSynced) {
      syncCartAfterLogin(session.user.id);
      useLocalAddressStore.getState().clearAddresses();
    }
    if (status === "unauthenticated") {
      resetCartSync();
      resetAddressesSync();
    }
  }, [
    session,
    status,
    isCartSynced,
    syncCartAfterLogin,
    resetCartSync,
    resetAddressesSync,
  ]);

  return null;
}
