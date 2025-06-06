/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useLocalAddressStore } from "@/store/addressStore";
import useCartStore from "@/store/cartStore";
import { useSessionUser } from "@/context/sessionContext";
import { useEffect } from "react";
import { useSyncCart } from "@/hooks/useSyncCart";

export default function SyncCart() {
  const { data: session, status } = useSessionUser();
  const resetCartSync = useCartStore((state) => state.resetCartSync);
  const resetAddressesSync = useLocalAddressStore(
    (state) => state.resetAddressesSync
  );
  const isCartSynced = useCartStore((state) => state.isCartSynced);
  const { mutate: syncCart } = useSyncCart();

  useEffect(() => {
    if (!session?.user?.id || isCartSynced) return;

    if (session.user.role === "admin") {
      return;
    }

    syncCart(session.user.id);
    useLocalAddressStore.getState().clearAddresses();
  }, [session?.user?.id, isCartSynced]);

  useEffect(() => {
    if (status === "unauthenticated") {
      resetCartSync();
      resetAddressesSync();
    }
  }, [status]);

  return null;
}
