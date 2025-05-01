import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAuthAxios } from "@/lib/axiosAuth";
import { APIResponse, Cart, CartItem } from "@/app/types/dataType";
import { LocalCart } from "@/store/cartStore";

// Query lấy giỏ hàng của user
export const useUserCartQuery = (userId: string, enabled = true) => {
  return useQuery({
    queryKey: ["user-cart", userId],
    queryFn: async () => {
      const axios = await getAuthAxios();
      const res = await axios.get<APIResponse<Cart | LocalCart>>(
        `/cart/${userId}`
      );
      return res.data.data;
    },
    enabled: !!userId && enabled,
    refetchOnWindowFocus: false, // Không cần refetch khi focus lại window
  });
};

// Mutation thêm sản phẩm vào giỏ hàng
export const useAddToUserCartMutation = () => {
  const queryClient = useQueryClient(); // Lấy queryClient
  return useMutation<APIResponse<CartItem>, Error, CartItem>({
    mutationFn: async (cartItem) => {
      const axios = await getAuthAxios();
      const res = await axios.post<APIResponse<CartItem>>(
        "/cart-item",
        cartItem
      );
      return res.data;
    },
    onSuccess: () => {
      // Invalidate cache khi có mutation thành công
      queryClient.invalidateQueries({ queryKey: ["user-cart"] });
    },
  });
};

// Mutation xóa sản phẩm khỏi giỏ hàng
export const useRemoveUserCartItemMutation = () => {
  const queryClient = useQueryClient(); // Lấy queryClient
  return useMutation<APIResponse<CartItem>, Error, { id: string }>({
    mutationFn: async ({ id }) => {
      const axios = await getAuthAxios();
      const res = await axios.delete<APIResponse<CartItem>>(`/cart-item/${id}`);
      return res.data;
    },
    onSuccess: () => {
      // Invalidate cache khi xóa thành công
      queryClient.invalidateQueries({ queryKey: ["user-cart"] });
    },
  });
};

// Mutation cập nhật số lượng sản phẩm trong giỏ hàng
export const useUpdateUserCartItemMutation = () => {
  const queryClient = useQueryClient(); // Lấy queryClient
  return useMutation<
    APIResponse<CartItem>,
    Error,
    { id: string; quantity: number }
  >({
    mutationFn: async ({ id, quantity }) => {
      const axios = await getAuthAxios();
      const res = await axios.put<APIResponse<CartItem>>(`/cart-item/${id}`, {
        quantity,
      });
      return res.data;
    },
    onSuccess: () => {
      // Invalidate cache khi cập nhật thành công
      queryClient.invalidateQueries({ queryKey: ["user-cart"] });
    },
  });
};

// Mutation xóa tất cả sản phẩm khỏi giỏ hàng
export const useClearUserCartMutation = () => {
  const queryClient = useQueryClient(); // Lấy queryClient
  return useMutation<APIResponse<null>, Error, void>({
    mutationFn: async () => {
      const axios = await getAuthAxios();
      const res = await axios.delete<APIResponse<null>>("/cart-item/clear");
      return res.data;
    },
    onSuccess: () => {
      // Invalidate cache khi xóa tất cả sản phẩm thành công
      queryClient.invalidateQueries({ queryKey: ["user-cart"] });
    },
  });
};
