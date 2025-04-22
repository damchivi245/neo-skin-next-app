/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query";
import { fetchProducts, PaginatedResponse } from "@/lib/api/products";
import { Product } from "@/app/types/dataType";
import { fetchProductDetail } from "@/lib/api/products";
import { fetchProductTypes } from "@/lib/api/products";
import { fetchBrands } from "@/lib/api/products";

interface UseProductsQueryOptions {
  filter?: Record<string, any>;
  page?: number;
}

export const useProductsQuery = ({
  filter = {},
  page = 1,
}: UseProductsQueryOptions) => {
  return useQuery<PaginatedResponse<Product>, Error>({
    queryKey: ["products", filter, page],
    queryFn: () => fetchProducts(filter, page),
    placeholderData: (previousData) => previousData,
  });
};

export const useProductDetailQuery = (handle: string) => {
  return useQuery({
    queryKey: ["product-detail", handle],
    queryFn: () => fetchProductDetail(handle),
    enabled: !!handle,
  });
};

export const useProductTypesQuery = () => {
  return useQuery({
    queryKey: ["product-types"],
    queryFn: fetchProductTypes,
  });
};

export const useBrandsQuery = () => {
  return useQuery({
    queryKey: ["brands"],
    queryFn: fetchBrands,
  });
};
