import { Cart, CartItem } from "@/app/types/dataType";
import { toast } from "sonner";
import { create } from "zustand";

interface CartStore {
  cart: Cart | null;
  fetchCart: () => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  updateCartItem: (itemId: string, quantity: number) => void;
}

const useCartStore = create<CartStore>((set) => ({
  cart: null,

  fetchCart: () => {
    if (typeof window !== "undefined") {
      const storedCart = JSON.parse(localStorage.getItem("cart") || "null");
      set({ cart: storedCart });
    }
  },

  addToCart: (item) =>
    set((state) => {
      if (!state.cart) return state; // nếu chưa có cart thì không làm gì

      const existingItem = state.cart.items.find(
        (cartItem) => cartItem.variantId === item.variantId
      );

      let updatedItems: CartItem[];
      if (existingItem) {
        updatedItems = state.cart.items.map((cartItem) =>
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
        updatedItems = [...state.cart.items, item];
      }

      const updatedCart: Cart = {
        ...state.cart,
        items: updatedItems,
        itemCount: updatedItems.reduce((count, i) => count + i.quantity, 0),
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

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      toast.success("Đã thêm vào giỏ hàng!");
      return { cart: updatedCart };
    }),

  removeFromCart: (itemId) =>
    set((state) => {
      if (!state.cart) return state;

      const updatedItems = state.cart.items.filter(
        (item) => item.id !== itemId
      );

      const updatedCart: Cart = {
        ...state.cart,
        items: updatedItems,
        itemCount: updatedItems.reduce((count, i) => count + i.quantity, 0),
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

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return { cart: updatedCart };
    }),

  clearCart: () =>
    set(() => {
      localStorage.removeItem("cart");
      return { cart: null };
    }),

  updateCartItem: (itemId, quantity) =>
    set((state) => {
      if (!state.cart) return state;

      const updatedItems = state.cart.items.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity,
              totalPrice: (item.totalPrice / item.quantity) * quantity,
            }
          : item
      );

      const updatedCart: Cart = {
        ...state.cart,
        items: updatedItems,
        itemCount: updatedItems.reduce((count, i) => count + i.quantity, 0),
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

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return { cart: updatedCart };
    }),
}));

export default useCartStore;
