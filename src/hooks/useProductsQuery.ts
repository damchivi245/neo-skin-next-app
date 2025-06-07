/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchProducts, PaginatedResponse } from "@/lib/api/products";
import { Product } from "@/app/types/dataType";
import { fetchProductDetail } from "@/lib/api/products";
import { fetchProductTypes } from "@/lib/api/products";
import { fetchBrands } from "@/lib/api/products";
import { getAuthAxios } from "@/lib/axiosAuth";
import { toast } from "sonner";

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
    staleTime: 1000 * 60 * 60,
    refetchOnWindowFocus: false,
  });
};

export const useProductDetailQuery = (handle: string) => {
  return useQuery({
    queryKey: ["product-detail", handle],
    queryFn: () => fetchProductDetail(handle),
    enabled: !!handle,
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 60,
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Partial<Product>) => {
      const axios = await getAuthAxios();
      const res = await axios.post("/products", data);
      return res.data as any;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Product>;
    }) => {
      const axios = await getAuthAxios();
      const res = await axios.put(`/products/${id}`, data);
      return res.data as Product;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({
        queryKey: ["product-detail", variables.id],
      });
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const axios = await getAuthAxios();
      await axios.delete(`/products/${id}`);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};

export const useProductTypesQuery = () => {
  return useQuery({
    queryKey: ["product-types"],
    queryFn: fetchProductTypes,
    staleTime: 1000 * 60 * 60,
    refetchOnWindowFocus: false,
  });
};

export const useBrandsQuery = () => {
  return useQuery({
    queryKey: ["brands"],
    queryFn: fetchBrands,
    staleTime: 1000 * 60 * 60,
    refetchOnWindowFocus: false,
  });
};
