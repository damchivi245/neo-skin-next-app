/* eslint-disable @typescript-eslint/no-explicit-any */
import { Review } from "@/app/types/dataType";
import { getAuthAxios } from "@/lib/axiosAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useFetchReviews = (productId: string) => {
  return useQuery<Review[]>({
    queryKey: ["reviews", productId],
    queryFn: async () => {
      const axios = await getAuthAxios();
      const res = await axios.get("/review", {
        params: { productId },
      });
      return res.data ?? [];
    },
    staleTime: 1000 * 60 * 5,
    enabled: !!productId,
  });
};

export const useCreateReview = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: any) => {
      const axios = await getAuthAxios();
      const res = await axios.post("/review", data);
      return res.data as Review;
    },
    onSuccess: (_data, variables) => {
      // Cập nhật lại danh sách review theo productId
      queryClient.invalidateQueries({
        queryKey: ["reviews", variables.productId],
      });
    },
  });
};
