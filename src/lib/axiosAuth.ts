// lib/api/axiosInstance.ts
import axios from "axios";
import { getSession } from "next-auth/react";

export const getAuthAxios = async () => {
  const session = await getSession();
  const token = session?.accessToken;

  const instance = axios.create({
    baseURL: "/api",
  });

  instance.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return instance;
};
