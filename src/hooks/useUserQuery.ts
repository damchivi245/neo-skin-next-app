import { getAuthAxios } from "@/lib/axiosAuth";
import { useQuery } from "@tanstack/react-query";
// import { getSession } from "next-auth/react";
import { useSessionUser } from "@/context/sessionContext";

// import { SessionUser } from "@/app/types/session";
import { User } from "@/app/types/dataType";

// export const useFetchSession = () => {
//   return useQuery<SessionUser | null>({
//     queryKey: ["session-user"],
//     queryFn: async () => {
//       const session = await getSession();
//       if (!session?.user) return null;
//       return {
//         id: session.user.id,
//         role: session.user.role,
//         name: session.user.name,
//         email: session.user.email,
//       };
//     },
//   });
// };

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

export const useCurrentUser = () => {
  const { data: session, status } = useSessionUser();

  const userId = session?.user.id;

  const { data: user, isLoading: isUserLoading } = useQuery<User>({
    queryKey: ["user", userId],
    queryFn: async () => {
      if (!userId) throw new Error("User ID is not available");
      const axios = await getAuthAxios();
      const res = await axios.get(`/users/${userId}`);
      return res.data;
    },
    enabled: !!userId && status === "authenticated",
    staleTime: 1000 * 60 * 5,
  });

  return {
    session,
    user,
    isLoading: status === "loading" || isUserLoading,
  };
};
