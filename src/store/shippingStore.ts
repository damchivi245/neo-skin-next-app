import { create } from "zustand";

interface ShippingState {
  selectedShippingMethod: string;
  shippingPrice: number;
  setShippingMethod: (method: string, price: number) => void;
}

export const useShippingStore = create<ShippingState>((set) => ({
  selectedShippingMethod: "standard", // Phương thức mặc định
  shippingPrice: 5, // Giá mặc định cho phương thức standard
  setShippingMethod: (method, price) =>
    set({ selectedShippingMethod: method, shippingPrice: price }),
}));
