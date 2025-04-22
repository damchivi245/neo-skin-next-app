/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Cart, CartItem, Variant } from "@/app/types/dataType";
import { toast } from "sonner";
import { getAuthAxios } from "@/lib/axiosAuth";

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
  customization?: Record<string, any>;
};

interface CartStore {
  cart: LocalCart | null;
  userCart: Cart | null;
  loading: boolean;
  error: boolean | null;
  isCartSynced: boolean;

  addToCart: (item: LocalCartItem) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItem: (itemId: string, quantity: number) => void;
  clearCart: () => void;

  syncCartAfterLogin: (userId: string) => Promise<void>;

  addToUserCart: (item: CartItem) => Promise<void>;
  removeFromUserCart: (itemId: string) => Promise<void>;
  updateUserCartItem: (itemId: string, quantity: number) => Promise<void>;
  clearUserCart: () => Promise<void>;

  fetchCart: () => void;
  fetchUserCart: (id: string) => void;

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
    (set, get) => ({
      cart: null,
      userCart: null,
      loading: false,
      error: null,
      isCartSynced: false,

      fetchUserCart: async (id: string) => {
        set({ loading: true, error: null });
        try {
          const axios = await getAuthAxios();
          const res = await axios.get(`/cart/${id}`);
          set({ userCart: res.data.data });
        } catch (err: any) {
          set({ error: err?.response?.data?.message || "Lỗi khi tải địa chỉ" });
        } finally {
          set({ loading: false });
        }
      },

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
                      (cartItem.totalPrice / cartItem.quantity) *
                      (cartItem.quantity + item.quantity),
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
              (sum, i) => sum + i.totalDiscount,
              0
            ),
            checkoutAmount: updatedItems.reduce(
              (sum, i) => sum + i.totalPrice - i.totalDiscount,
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
                  totalPrice: (item.totalPrice / item.quantity) * quantity,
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

      syncCartAfterLogin: async (userId) => {
        if (get().isCartSynced) {
          return;
        }

        try {
          const cart = get().cart;
          if (!cart) return;

          const localCartItems = cart.items.map((item) => ({
            variantId: item.variantId,
            quantity: item.quantity,
            totalPrice: item.totalPrice,
            totalDiscount: item.totalDiscount,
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
          set({ isCartSynced: true });
          set({ cart: defaultCart });
        } catch (error) {
          console.error(error);
        }
      },
      resetCartSync: () => set({ isCartSynced: false }),

      addToUserCart: async (item) => {
        try {
          const axios = await getAuthAxios();
          await axios.post("/cart-item", item);
          toast.success("Added to cart!");
        } catch (error) {
          console.error(error);
          toast.error("Failed to add to cart.");
        }
      },

      removeFromUserCart: async (itemId: string) => {
        try {
          const axios = await getAuthAxios();
          await axios.delete(`/cart-item/${itemId}`);
          toast.success("Removed from cart!");
        } catch (error) {
          console.error(error);
          toast.error("Failed to remove item.");
        }
      },

      updateUserCartItem: async (itemId: string, quantity: number) => {
        try {
          const axios = await getAuthAxios();
          await axios.put(`/cart-item/${itemId}`, { itemId, quantity });
          toast.success("Cart updated!");
        } catch (error) {
          console.error(error);
          toast.error("Failed to update cart.");
        }
      },

      clearUserCart: async () => {
        try {
          const axios = await getAuthAxios();
          await axios.delete("/cart-item/clear");
          toast.success("Cart cleared!");
        } catch (error) {
          console.error(error);
          toast.error("Failed to clear cart.");
        }
      },
    }),

    { name: "cart-storage" }
  )
);

export default useCartStore;
