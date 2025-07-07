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
      console.log("res", res);

      return res.data;
    },
    onSuccess: (data, variables) => {
      console.log("data", data);

      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({
        queryKey: ["product-detail", variables.id],
      });
    },
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });
};
export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      console.log("id", id);
      const axios = await getAuthAxios();
      const res = await axios.delete(`/products/${id}`);
      return res.data;
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success(res.message);
    },
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });
};

export const useDeleteProducts = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: string[]) => {
      const axios = await getAuthAxios();
      const res = await axios.delete(`/products`, { data: { ids } });
      return res.data;
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success(res.message);
    },
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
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
