/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/api/products.ts
import { getAuthAxios } from "@/lib/axiosAuth";
import { Product, Brand, ProductType } from "@/app/types/dataType";

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
}

export interface DetailResponse<T> {
  data: T;
}

const axios = await getAuthAxios();

export const fetchProducts = async (
  filter: Record<string, any> = {},
  page = 1
): Promise<PaginatedResponse<Product>> => {
  const itemsPerPage = 9;
  const skip = (page - 1) * itemsPerPage;
  const { data } = await axios.get("/products", {
    params: { ...filter, limit: itemsPerPage, skip },
  });
  return data;
};

export const fetchProductDetail = async (
  handle: string
): Promise<DetailResponse<Product>> => {
  const { data } = await axios.get(`/products/${handle}`);
  return data;
};

export const fetchProductTypes = async (): Promise<
  DetailResponse<ProductType[]>
> => {
  const { data } = await axios.get("/product-type");
  return data;
};

export const fetchBrands = async (): Promise<DetailResponse<Brand[]>> => {
  const { data } = await axios.get("/brands");
  return data;
};
