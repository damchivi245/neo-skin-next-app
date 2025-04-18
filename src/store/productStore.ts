/* eslint-disable @typescript-eslint/no-explicit-any */
import { Product, Variant, ProductType, Brand } from "@/app/types/dataType";
import { getAuthAxios } from "@/lib/axiosAuth";
import { create } from "zustand";

interface ProductState {
  products: Product[];
  productDetail: Product | null;
  productsType: ProductType[];
  brand: Brand[];
  variant: Variant[];
  loading: boolean;
  error: string | null;
  totalPages?: number;
  currentPage: number;
  totalCount?: number;

  filter: {
    productTypeId?: string;
    brandId?: string;
    productTitle?: string;
  };

  setFilter: (filter: ProductState["filter"]) => void;
  setCurrentPage: (page: number) => void;

  fetchProducts: (
    filter?: ProductState["filter"],
    page?: number
  ) => Promise<void>;

  fetchProductByHandle: (handle: string) => Promise<void>;

  fetchProductsTypes: () => Promise<void>;
  fetchBrands: () => Promise<void>;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  productDetail: null,
  variant: [],
  productsType: [],
  brand: [],
  filter: {},
  setFilter: (filter) => set({ filter }),
  loading: false,
  error: null,

  currentPage: 1,
  setCurrentPage: (page: number) => set({ currentPage: page }),

  fetchProducts: async (filter = {}, page = 1): Promise<void> => {
    set({ loading: true, error: null });
    try {
      const itemsPerPage = 12;
      const skip = (page - 1) * itemsPerPage;
      const axios = await getAuthAxios();
      const res = await axios.get(`/products`, {
        params: {
          ...filter,
          limit: itemsPerPage,
          skip: skip,
        },
      });

      const totalCount = res.data.total;
      const totalPages = Math.ceil(totalCount / itemsPerPage);
      set({ products: res.data.data, totalPages, totalCount });
    } catch (err: any) {
      set({ error: err?.response?.data?.message || "Lỗi khi tải sản phẩm" });
    } finally {
      set({ loading: false });
    }
  },

  fetchProductByHandle: async (handle: string) => {
    set({ loading: true });
    try {
      const axios = await getAuthAxios();
      const res = await axios.get(`/products/${handle}`);
      set({ productDetail: res.data.data });
    } finally {
      set({ loading: false });
    }
  },

  fetchProductsTypes: async () => {
    set({ loading: true, error: null });
    try {
      const axios = await getAuthAxios();
      const res = await axios.get("/product-type");
      set({ productsType: res.data.data });
    } catch (err: any) {
      set({ error: err?.response?.data?.message });
    } finally {
      set({ loading: false });
    }
  },

  fetchBrands: async () => {
    set({ loading: true, error: null });
    try {
      const axios = await getAuthAxios();
      const res = await axios.get("/brands");
      set({ brand: res.data.data });
    } catch (err: any) {
      set({ error: err?.response?.data?.message });
    } finally {
      set({ loading: false });
    }
  },
}));
