import { create } from "zustand";

interface ProductState {
  filter:
    | {
        productTypeId?: string;
        brandId?: string;
        productTitle?: string;
      }
    | undefined;
  currentPage: number;
  setFilter: (filter: ProductState["filter"]) => void;
  setCurrentPage: (page: number) => void;
  resetPagination: () => void;
}

export const useProductStore = create<ProductState>((set) => ({
  filter: undefined,
  currentPage: 1,
  resetPagination: () => set({ currentPage: 1 }),

  setFilter: (filter) => set({ filter }),
  setCurrentPage: (page) => set({ currentPage: page }),
}));
