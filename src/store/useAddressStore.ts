import { create } from "zustand";
import axios from "axios";

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  postalCode: string;
  street: string;
  state: string;
  city: string;
  country: string;
}

interface AddressStore {
  addresses: Address[];
  isLoading: boolean;
  fetchAddresses: () => Promise<void>;
  addAddress: (newAddress: Address) => void;
  removeAddress: (id: string) => void;
}

export const useAddressStore = create<AddressStore>((set) => ({
  addresses: [],
  isLoading: false,

  fetchAddresses: async () => {
    set({ isLoading: true });
    try {
      const res = await axios.get("/api/addresses");
      set({ addresses: res.data });
    } catch (err) {
      console.error("Fetch failed", err);
    } finally {
      set({ isLoading: false });
    }
  },

  addAddress: (newAddress) =>
    set((state) => ({
      addresses: [...state.addresses, newAddress],
    })),

  removeAddress: (id) =>
    set((state) => ({
      addresses: state.addresses.filter((addr) => addr.id !== id),
    })),
}));
