import { create } from "zustand";
import { Address } from "@/app/types/dataType";

interface AddressStore {
  addresses: Address[];
  loading: boolean;
  message: string | null;
  error: string | null;
  fetchUserAddresses: () => Promise<void>;
  addAddress: (newAddress: Address) => void;
  updateAddress: (addressId: string, updatedData: Address) => Promise<void>;
  removeAddress: (addressId: string) => Promise<void>;
}

export const useAddressStore = create<AddressStore>(() => ({
  addresses: [],
  message: null,
  loading: false,
  error: null,
  fetchUserAddresses: async () => {},
  addAddress: async () => {},
  updateAddress: async () => {},
  removeAddress: async () => {},
}));
