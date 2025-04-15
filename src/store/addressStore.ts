/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import { getAuthAxios } from "@/lib/axiosAuth";
import { Address } from "@/app/types/dataType";
import { getSession } from "next-auth/react";

interface AddressStore {
  // addresses: Address[];
  userAddresses: Address[];
  loading: boolean;
  error: string | null;
  message: string | null;
  // fetchAddresses: () => Promise<void>;
  fetchUserAddresses: () => Promise<void>;
  addAddress: (newAddress: Address) => void;
  updateAddress: (addressId: string, updatedData: Address) => Promise<void>;
  removeAddress: (addressId: string) => Promise<void>;
}

export const useAddressStore = create<AddressStore>((set) => ({
  // addresses: [],
  userAddresses: [],

  loading: false,
  error: null,
  message: null,
  // fetchAddresses: async () => {
  //   set({ loading: true, error: null });
  //   try {
  //     const axios = await getAuthAxios();
  //     const res = await axios.get("/address");
  //     set({ addresses: res.data.data });
  //   } catch (err: any) {
  //     set({ error: err?.response?.data?.message || "Lỗi khi tải địa chỉ" });
  //   } finally {
  //     set({ loading: false });
  //   }
  // },

  fetchUserAddresses: async () => {
    set({ loading: true, error: null });
    try {
      const session = await getSession();
      const axios = await getAuthAxios();
      const res = await axios.get(`/address?userId=${session?.user?.id}`);
      set({ userAddresses: res.data.data });
    } catch (err: any) {
      set({ error: err?.response?.data?.message || "Lỗi khi tải địa chỉ" });
    } finally {
      set({ loading: false });
    }
  },

  addAddress: async (newAddress) => {
    try {
      const axios = await getAuthAxios();
      const res = await axios.post("/address", newAddress);

      set((state) => ({
        userAddresses: [...state.userAddresses, res.data.data],
        message: res.data.message,
        error: null,
      }));
    } catch (err: any) {
      const errorMessage =
        err?.response?.data?.message || "Thêm địa chỉ thất bại";
      set({ error: errorMessage });
    }
  },

  updateAddress: async (addressId: string, updatedData: Address) => {
    try {
      const axios = await getAuthAxios();
      const res = await axios.put(`/address/${addressId}`, updatedData);

      set((state) => ({
        userAddresses: state.userAddresses.map((addr) =>
          addr.id === addressId ? res.data.data : addr
        ),
        message: res.data.message,
        error: null,
      }));
    } catch (err: any) {
      set({
        error: err?.response?.data?.message || "Cập nhật địa chỉ thất bại",
      });
    }
  },

  removeAddress: async (addressId: string) => {
    try {
      const axios = await getAuthAxios();
      const res = await axios.delete(`/address/${addressId}`);
      set((state) => ({
        userAddresses: state.userAddresses.filter(
          (addr) => addr.id !== addressId
        ),
        message: res.data.message,
        error: null,
      }));
    } catch (err: any) {
      set({ error: err?.response?.data?.message || "Xoá địa chỉ thất bại" });
    }
  },
}));
