/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useLocalAddressStore } from "@/store/addressStore";
import useCartStore from "@/store/cartStore";
import { useSessionUser } from "@/context/sessionContext";
import { useEffect } from "react";

export default function SyncCart() {
  const { data: session, status } = useSessionUser();
  const syncCartAfterLogin = useCartStore((state) => state.syncCartAfterLogin);
  const resetCartSync = useCartStore((state) => state.resetCartSync);
  const resetAddressesSync = useLocalAddressStore(
    (state) => state.resetAddressesSync
  );

  const isCartSynced = useCartStore((state) => state.isCartSynced);

  useEffect(() => {
    if (session?.user?.id && session?.user?.role !== "admin" && !isCartSynced) {
      syncCartAfterLogin(session.user.id);
      useLocalAddressStore.getState().clearAddresses();
    }
  }, [session?.user?.id, isCartSynced]); // chỉ phụ thuộc session id & cờ đã đồng bộ
  useEffect(() => {
    if (status === "unauthenticated") {
      resetCartSync();
      resetAddressesSync();
    }
  }, [status]); // không liên quan đến login nên không để chung

  return null;
}
