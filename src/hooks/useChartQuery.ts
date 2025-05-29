// hooks/useTopProducts.ts
import { getAuthAxios } from "@/lib/axiosAuth";
import { useQuery } from "@tanstack/react-query";

export function useStatsQuery<T>(key: string, url: string) {
  return useQuery<T>({
    queryKey: [key],
    queryFn: async () => {
      const axios = await getAuthAxios();
      const res = await axios.get(url);
      console.log("Response data:", res);
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });
}
