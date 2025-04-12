import { getSession } from "next-auth/react";
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "/api", // hoặc endpoint khác nếu cần
});

export default axiosInstance;

export const getAuthAxios = async () => {
  const session = await getSession();
  const token = session?.user?.accessToken;

  const instance = axiosInstance;

  instance.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return instance;
};
