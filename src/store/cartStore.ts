/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Variant } from "@/app/types/dataType";
import { toast } from "sonner";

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
  loading: boolean;
  addToCart: (item: LocalCartItem) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;

  updateCartItem: (itemId: string, quantity: number) => void;
  fetchCart: () => void; // fetchCart phải được khai báo và gọi để khởi tạo giỏ hàng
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
      cart: null, // Khởi tạo cart là null
      loading: false,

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
          const cart = state.cart || defaultCart; // Đảm bảo giỏ hàng không null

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
          return { cart: updatedCart };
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

          return { cart: updatedCart };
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
          const cart = state.cart || defaultCart; // Đảm bảo giỏ hàng không null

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

          return { cart: updatedCart };
        }),
    }),
    {
      name: "cart-storage", // tên key lưu ở localStorage
      partialize: (state) => ({ cart: state.cart }), // chỉ lưu cart, không lưu function
    }
  )
);

export default useCartStore;
