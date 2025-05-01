import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAuthAxios } from "@/lib/axiosAuth";
import { Address, APIResponse } from "@/app/types/dataType";

// Query lấy danh sách địa chỉ
export const useUserAddressesQuery = (userId: string) => {
  return useQuery({
    queryKey: ["user-addresses", userId],
    queryFn: async () => {
      const axios = await getAuthAxios();
      const res = await axios.get<APIResponse<Address[]>>(`/address/${userId}`);
      return res.data.data;
    },
    enabled: !!userId,
    refetchOnWindowFocus: false,
  });
};

// Mutation thêm địa chỉ
export const useAddAddressMutation = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation<APIResponse<Address>, Error, Address>({
    mutationFn: async (newAddress) => {
      const axios = await getAuthAxios();
      const res = await axios.post<APIResponse<Address>>(
        "/address",
        newAddress
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-addresses", userId] });
    },
  });
};

// Mutation cập nhật địa chỉ
export const useUpdateAddressMutation = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation<
    APIResponse<Address>,
    Error,
    { addressId: string; updatedData: Address }
  >({
    mutationFn: async ({ addressId, updatedData }) => {
      const axios = await getAuthAxios();
      const res = await axios.put<APIResponse<Address>>(
        `/address/${addressId}`,
        updatedData
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-addresses", userId] });
    },
  });
};

// Mutation xoá địa chỉ
export const useRemoveAddressMutation = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation<APIResponse<null>, Error, string>({
    mutationFn: async (addressId) => {
      const axios = await getAuthAxios();
      const res = await axios.delete<APIResponse<null>>(
        `/address/${addressId}`
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-addresses", userId] });
    },
  });
};
