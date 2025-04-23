// hooks/useUserQuery.ts
import { getAuthAxios } from "@/lib/axiosAuth";
import { useQuery } from "@tanstack/react-query";
import { getSession } from "next-auth/react";
import { SessionUser } from "@/app/types/session";
import { User } from "@/app/types/dataType";

export const useFetchSession = () => {
  return useQuery<SessionUser | null>({
    queryKey: ["session-user"],
    queryFn: async () => {
      const session = await getSession();
      if (!session?.user) return null;
      return {
        id: session.user.id,
        role: session.user.role,
        name: session.user.name,
        email: session.user.email,
      };
    },
    staleTime: 1000 * 60 * 5, // 5 phút
  });
};

export const useFetchUsers = () => {
  return useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const axios = await getAuthAxios();
      const res = await axios.get("/users");
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });
};

export const useFetchUserById = (id: string) => {
  return useQuery<User>({
    queryKey: ["user", id],
    queryFn: async () => {
      const axios = await getAuthAxios();
      const res = await axios.get(`/users/${id}`);
      return res.data;
    },
    enabled: !!id, // chỉ fetch nếu có id
    staleTime: 1000 * 60 * 5,
  });
};
