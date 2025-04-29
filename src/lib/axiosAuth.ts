import axios from "axios";
import { getSession } from "next-auth/react";

const getToken = async () => {
  const session = await getSession();
  return session?.accessToken;
};

export const getAuthAxios = async () => {
  const token = await getToken();

  const instance = axios.create({
    baseURL: "/api",
  });

  instance.interceptors.request.use((config) => {
    // Nếu có token, thêm vào header Authorization
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Xử lý lỗi nếu cần
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      // Nếu token hết hạn hoặc người dùng không xác thực, bạn có thể thực hiện logout hoặc điều hướng.
      if (error.response?.status === 401) {
        // Ví dụ: Điều hướng người dùng đến trang login nếu token hết hạn.
        // Redirect hoặc làm gì đó, ví dụ:
        window.location.href = "/auth/login";
      }
      return Promise.reject(error);
    }
  );

  return instance;
};
