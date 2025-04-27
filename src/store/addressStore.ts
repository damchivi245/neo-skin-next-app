import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Address } from "@/app/types/dataType";

interface LocalAddressState {
  LocalAddresses: Address[];
  isAddressesSynced: boolean;

  addAddress: (address: Address) => void;
  updateAddress: (addressId: string, updatedData: Address) => void;
  removeAddress: (addressId: string) => void;
  setAddresses: (addresses: Address[]) => void;

  resetAddressesSync: () => void;
}

export const useLocalAddressStore = create<LocalAddressState>()(
  persist(
    (set) => ({
      LocalAddresses: [],
      isAddressesSynced: false,
      addAddress: (address) =>
        set((state) => ({
          LocalAddresses: [...state.LocalAddresses, address],
        })),

      updateAddress: (addressId, updatedData) =>
        set((state) => ({
          LocalAddresses: state.LocalAddresses.map((addr) =>
            addr.id === addressId ? { ...addr, ...updatedData } : addr
          ),
        })),

      removeAddress: (addressId) =>
        set((state) => ({
          LocalAddresses: state.LocalAddresses.filter(
            (addr) => addr.id !== addressId
          ),
        })),

      setAddresses: (LocalAddresses) => set({ LocalAddresses }),
      resetAddressesSync: () => set({ isAddressesSynced: false }),
    }),
    {
      name: "local-address-store",
    }
  )
);
