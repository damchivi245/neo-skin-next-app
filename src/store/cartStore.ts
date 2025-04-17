/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";

interface CartItem {
  id: string;
  cartId: string;
  variantId: string;
  quantity: number;
  totalPrice: number;
  totalDiscount: number;
  customization?: Record<string, any>;
  createdAt: Date;
}

interface CartStore {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  updateCartItem: (itemId: string, quantity: number) => void;
}

const useCartStore = create<CartStore>((set) => ({
  cart: JSON.parse(localStorage.getItem("cart") || "[]"),
  addToCart: (item) =>
    set((state) => {
      const newCart = [...state.cart, item];
      localStorage.setItem("cart", JSON.stringify(newCart));
      return { cart: newCart };
    }),
  removeFromCart: (itemId) =>
    set((state) => {
      const newCart = state.cart.filter((item) => item.id !== itemId);
      localStorage.setItem("cart", JSON.stringify(newCart));
      return { cart: newCart };
    }),
  clearCart: () =>
    set(() => {
      localStorage.removeItem("cart");
      return { cart: [] };
    }),
  updateCartItem: (itemId, quantity) =>
    set((state) => {
      const newCart = state.cart.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      );
      localStorage.setItem("cart", JSON.stringify(newCart));
      return { cart: newCart };
    }),
}));

export default useCartStore;
