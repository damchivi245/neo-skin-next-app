/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Variant } from "@/app/types/dataType";
import { toast } from "sonner";
// import { getAuthAxios } from "@/lib/axiosAuth";

export type LocalCart = {
  id: string;
  userId?: string;
  items: LocalCartItem[];
  currency: string;
  totalPrice: number;
  totalDiscount: number;
  itemCount: number;
  checkoutAmount: number;
  requiresShipping: boolean;
};

type LocalCartItem = {
  id: string;
  cartId: string;
  variantId: string;
  variant: Variant;
  imageUrl?: string;
  quantity: number;
  totalPrice: number;
  totalDiscount: number;
  customization?: any;
};

interface CartStore {
  cart: LocalCart | null;
  loading: boolean;
  error: boolean | null;
  isCartSynced: boolean;

  addToCart: (item: LocalCartItem) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItem: (itemId: string, quantity: number) => void;
  clearCart: () => void;

  // syncCartAfterLogin: (userId: string) => Promise<void>;
  fetchCart: () => void;
  resetCartSync: () => void;
}

const defaultCart: LocalCart = {
  id: "local",
  items: [],
  currency: "USD",
  totalPrice: 0,
  totalDiscount: 0,
  itemCount: 0,
  checkoutAmount: 0,
  requiresShipping: true,
};

const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cart: defaultCart,
      loading: false,
      error: null,
      isCartSynced: false,

      fetchCart: () => {
        if (typeof window !== "undefined") {
          const storedCart = localStorage.getItem("cart");
          if (storedCart) {
            set({ cart: JSON.parse(storedCart) });
          } else {
            set({ cart: defaultCart });
          }
        }
      },

      addToCart: (item) =>
        set((state) => {
          const cart = state.cart || defaultCart;
          console.log("cart", cart);
          const existingItem = cart.items.find(
            (cartItem) => cartItem.variantId === item.variantId
          );

          let updatedItems: LocalCartItem[] = [];
          if (existingItem) {
            updatedItems = cart.items.map((cartItem) =>
              cartItem.variantId === item.variantId
                ? {
                    ...cartItem,
                    quantity: cartItem.quantity + item.quantity,
                    totalPrice:
                      cartItem.totalPrice +
                      (item.totalPrice ?? 0 * item.quantity),
                    totalDiscount:
                      (cartItem.totalDiscount ?? 0) + (item.totalDiscount ?? 0),
                  }
                : cartItem
            );
          } else {
            updatedItems = [...cart.items, item];
          }

          const updatedCart: LocalCart = {
            ...cart,
            items: updatedItems,
            itemCount: updatedItems.reduce((sum, i) => sum + i.quantity, 0),
            totalPrice: updatedItems.reduce((sum, i) => sum + i.totalPrice, 0),
            totalDiscount: updatedItems.reduce(
              (sum, i) => sum + (i.totalDiscount ?? 0),
              0
            ),
            checkoutAmount: updatedItems.reduce(
              (sum, i) => sum + i.totalPrice - (i.totalDiscount ?? 0),
              0
            ),
          };

          toast.success("Added to cart!");
          return { cart: updatedCart, isCartSynced: false };
        }),

      removeFromCart: (itemId) =>
        set((state) => {
          const cart = state.cart || defaultCart;

          const updatedItems = cart.items.filter((item) => item.id !== itemId);

          const updatedCart: LocalCart = {
            ...cart,
            items: updatedItems,
            itemCount: updatedItems.reduce((sum, i) => sum + i.quantity, 0),
            totalPrice: updatedItems.reduce((sum, i) => sum + i.totalPrice, 0),
            totalDiscount: updatedItems.reduce(
              (sum, i) => sum + i.totalDiscount,
              0
            ),
            checkoutAmount: updatedItems.reduce(
              (sum, i) => sum + i.totalPrice - i.totalDiscount,
              0
            ),
          };

          return { cart: updatedCart, isCartSynced: false };
        }),

      clearCart: () =>
        set(() => ({
          cart: {
            id: "local",
            items: [],
            currency: "USD",
            totalPrice: 0,
            totalDiscount: 0,
            itemCount: 0,
            checkoutAmount: 0,
            requiresShipping: true,
          },
        })),

      updateCartItem: (itemId, quantity) =>
        set((state) => {
          const cart = state.cart || defaultCart;

          const updatedItems = cart.items.map((item) =>
            item.id === itemId
              ? {
                  ...item,
                  quantity,
                  totalPrice:
                    (item.variant.discountedPrice &&
                    item.variant.discountedPrice > 0
                      ? item.variant.discountedPrice
                      : item.variant.price) * quantity,
                }
              : item
          );
          const updatedCart: LocalCart = {
            ...cart,
            items: updatedItems,
            itemCount: updatedItems.reduce((sum, i) => sum + i.quantity, 0),
            totalPrice: updatedItems.reduce((sum, i) => sum + i.totalPrice, 0),
            totalDiscount: updatedItems.reduce(
              (sum, i) => sum + i.totalDiscount,
              0
            ),
            checkoutAmount: updatedItems.reduce(
              (sum, i) => sum + i.totalPrice - i.totalDiscount,
              0
            ),
          };

          return { cart: updatedCart, isCartSynced: false };
        }),

      // syncCartAfterLogin: async (userId) => {
      //   if (get().isCartSynced) {
      //     return;
      //   }

      //   try {
      //     const cart = get().cart;
      //     if (!cart) return;

      //     const localCartItems = cart.items.map((item) => ({
      //       variantId: item.variantId,
      //       quantity: item.quantity,
      //       totalPrice: item.totalPrice,
      //       totalDiscount: item.totalDiscount,
      //       variant: item.variant,
      //       customization: item.customization ?? {},
      //     }));

      //     const axios = await getAuthAxios();
      //     const res = await axios.post("/cart/sync", {
      //       userId,
      //       localCartItems,
      //     });
      //     if (res.status !== 200) {
      //       throw new Error("Sync cart failed");
      //     }
      //     set({
      //       isCartSynced: true,
      //       cart: defaultCart,
      //     });
      //   } catch (error) {
      //     console.error(error);
      //   }
      // },
      resetCartSync: () => set({ isCartSynced: false }),
    }),
    { name: "cart-storage" }
  )
);

export default useCartStore;
