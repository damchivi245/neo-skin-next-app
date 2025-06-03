/* eslint-disable @typescript-eslint/no-explicit-any */
// hooks/useSyncCart.ts
import { useMutation } from "@tanstack/react-query";
import { getAuthAxios } from "@/lib/axiosAuth";
import useCartStore from "@/store/cartStore";

export const useSyncCart = () => {
  const { cart, isCartSynced, resetCartSync } = useCartStore.getState();

  return useMutation({
    mutationFn: async (userId: string) => {
      if (isCartSynced || !cart) return;

      const localCartItems = cart.items.map((item) => ({
        variantId: item.variantId,
        quantity: item.quantity,
        totalPrice: item.totalPrice,
        totalDiscount: item.totalDiscount,
        variant: item.variant,
        customization: item.customization ?? {},
      }));

      const axios = await getAuthAxios();
      const res = await axios.post("/cart/sync", {
        userId,
        localCartItems,
      });

      if (res.status !== 200) {
        throw new Error("Sync cart failed");
      }

      useCartStore.setState({
        isCartSynced: true,
        cart: {
          ...cart,
          items: [],
          itemCount: 0,
          totalPrice: 0,
          totalDiscount: 0,
          checkoutAmount: 0,
        },
      });
    },
    onError: (error: any) => {
      console.error(error);
      resetCartSync(); // cho phép retry
    },
  });
};
