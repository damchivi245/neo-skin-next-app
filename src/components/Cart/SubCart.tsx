import { LocalCart } from "@/store/cartStore";
import QuantityInput from "../ui/quantity-input";
import { formatCurrency } from "@/hooks/formatCurrency";
import Link from "next/link";
import { Cart } from "@/app/types/dataType";
import Image from "next/image";
import { useState } from "react";
import { SaveIcon, Trash2Icon } from "lucide-react";
import { useUserStore } from "@/store/userStore";
import { UseMutationResult } from "@tanstack/react-query";
import { APIResponse } from "@/hooks/useUserCartQuery";
import { SessionUser } from "@/app/types/session";
import { toast } from "sonner";

// Type props
type SubCartProps = {
  userData: SessionUser | null;
  cartData: Cart | LocalCart | null;
  cartActions: {
    clearCart: () => void;
    clearCartMutation: UseMutationResult<
      APIResponse<null>, // 🛠️ chỗ này API clear trả về { message, data: null }
      Error,
      void
    >;
    removeFromCart: (id: string) => void;
    removeCartItemMutation: UseMutationResult<
      APIResponse<{ id: string }>, // 🛠️ xóa item xong trả về id đã xóa
      Error,
      { id: string }
    >;
    updateCartItem: (id: string, quantity: number) => void;
    updateCartItemMutation: UseMutationResult<
      APIResponse<{ id: string; quantity: number }>, // 🛠️ update số lượng xong trả về id + quantity
      Error,
      { id: string; quantity: number }
    >;
  };
};

const SubCart = ({ userData, cartData, cartActions }: SubCartProps) => {
  const {
    clearCart,
    clearCartMutation,
    removeFromCart,
    removeCartItemMutation,
    updateCartItem,
    updateCartItemMutation,
  } = cartActions;
  const [localQuantities, setLocalQuantities] = useState<{
    [key: string]: number;
  }>({});
  const { fetchUserById } = useUserStore();

  const isGuest = !userData;
  const currentCartItems = cartData?.items;

  const handleClearAll = async () => {
    try {
      if (isGuest) {
        clearCart(); // Xóa giỏ hàng nếu là khách
      } else {
        clearCart(); // Cập nhật UI trước

        const res = await clearCartMutation.mutateAsync(); // Xóa giỏ hàng từ server
        toast.success(res.message);
      }
    } catch (error) {
      console.error("Failed to clear cart", error);
      fetchUserById(); // Fetch lại khi gặp lỗi
    }
  };

  const handleRemove = async (id: string) => {
    try {
      if (isGuest) {
        removeFromCart(id); // Xóa sản phẩm nếu là khách
      } else {
        removeFromCart(id); // Cập nhật UI trước
        // Xóa sản phẩm từ server
        const res = await removeCartItemMutation.mutateAsync({ id });
        toast.success(res.message);
      }
    } catch (error) {
      console.error("Failed to remove cart item", error);
      fetchUserById(); // Fetch lại khi gặp lỗi
    }
  };

  const handleQuantityChange = (id: string, quantity: number) => {
    setLocalQuantities((prev) => ({ ...prev, [id]: quantity }));
  };

  const handleUpdateQuantity = async (id: string) => {
    const quantity = localQuantities[id];
    if (quantity !== undefined) {
      try {
        if (isGuest) {
          updateCartItem(id, quantity); // Cập nhật giỏ hàng của khách
        } else {
          const res = await updateCartItemMutation.mutateAsync({
            id,
            quantity,
          }); // Cập nhật giỏ hàng từ server
          toast.success(res.message);
        }
      } catch (error) {
        console.error("Failed to update cart item", error);
        fetchUserById(); // Fetch lại khi gặp lỗi
      }
    }
  };

  return (
    <div className="w-full space-y-2 font-oxygen min-h-[65vh]">
      <button
        className="text-xs cursor-pointer hover:underline"
        onClick={handleClearAll}
      >
        Clear All
      </button>

      {currentCartItems?.length === 0 ? (
        <div className="flex items-center justify-center w-full py-10 text-gray-400">
          Your cart is empty.
        </div>
      ) : (
        currentCartItems?.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-6 gap-3 p-3 transition border rounded-md hover:shadow-sm"
          >
            {/* Image */}
            <div className="col-span-2">
              <div className="relative flex items-center justify-center w-full overflow-hidden bg-gray-100 rounded-md aspect-square">
                <Image
                  src={item.variant.imageUrl || "/images/no-image.png"}
                  alt={item.variant.VariantTitle || "Product Image"}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col justify-between col-span-4">
              <div className="space-y-1">
                <Link
                  href={`/products/${item.variant?.product.handle}`}
                  className="text-sm font-semibold truncate"
                >
                  {item.variant?.product?.productTitle || "Unknown Product"}
                </Link>
                <p className="text-xs text-gray-500 truncate">
                  {item.variant?.VariantTitle || "Unknown Variant"}
                </p>
                <p className="text-xs text-gray-600">
                  {item.quantity} x{" "}
                  <span className="font-bold text-black">
                    {formatCurrency(
                      item.variant.discountedPrice || item.variant.price
                    )}
                  </span>
                </p>
              </div>

              <div className="flex items-center justify-between mt-2">
                <QuantityInput
                  value={localQuantities[item.id] ?? item.quantity}
                  onChange={(val) => handleQuantityChange(item.id, val)}
                />
                <div className="flex items-center gap-3">
                  {localQuantities[item.id] !== undefined &&
                    localQuantities[item.id] !== item.quantity && (
                      <button
                        className="flex items-center gap-1 text-xs cursor-pointer text-zinc-400 hover:underline"
                        onClick={() => handleUpdateQuantity(item.id)}
                      >
                        <SaveIcon size={20} />
                      </button>
                    )}
                  <button
                    className="flex items-center gap-1 text-xs text-red-500 cursor-pointer hover:underline"
                    onClick={() => handleRemove(item.variantId)}
                  >
                    <Trash2Icon size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SubCart;
