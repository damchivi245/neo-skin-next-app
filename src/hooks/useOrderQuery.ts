import { useQuery } from "@tanstack/react-query";
import { getAuthAxios } from "@/lib/axiosAuth";
import { Order, APIResponse } from "@/app/types/dataType";

// Query lấy danh sách địa chỉ
export const useUserOrdersQuery = (userId: string) => {
  return useQuery({
    queryKey: ["user-order", userId],
    queryFn: async () => {
      const axios = await getAuthAxios();
      const res = await axios.get<APIResponse<Order[]>>(`/order/${userId}`);
      return res.data.data;
    },
    enabled: !!userId,
    refetchOnWindowFocus: false,
  });
};
