import { useQuery } from "@tanstack/react-query";
import { getAuthAxios } from "@/lib/axiosAuth";
import { Order, APIResponse } from "@/app/types/dataType";

export const useUserOrdersQuery = (userId?: string) => {
  return useQuery<Order[]>({
    queryKey: ["user-order", userId],
    queryFn: async () => {
      const axios = await getAuthAxios();
      const { data } = await axios.get<APIResponse<Order[]>>(
        `/order/${userId}`
      );
      return data.data;
    },
    enabled: Boolean(userId),
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000,
  });
};
