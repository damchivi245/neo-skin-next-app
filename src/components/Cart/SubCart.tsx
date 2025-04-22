import { LocalCart } from "@/store/cartStore";
import QuantityInput from "../ui/quantity-input";
import { formatCurrency } from "@/hooks/formatCurrency";
import Link from "next/link";
import { Cart, User } from "@/app/types/dataType";
import Image from "next/image";
import { useState } from "react";
import { SaveIcon, Trash2Icon } from "lucide-react";
import { useUserStore } from "@/store/userStore";

// Type props
type SubCartProps = {
  userData: User | null;
  cartData: Cart | LocalCart;
  cartActions: {
    clearCart: () => void;
    clearUserCart: () => void;
    removeFromCart: (id: string) => void;
    removeFromUserCart: (id: string) => void;
    updateCartItem: (id: string, quantity: number) => void;
    updateUserCartItem: (id: string, quantity: number) => void;
  };
};

const SubCart = ({ userData, cartData, cartActions }: SubCartProps) => {
  const {
    clearCart,
    clearUserCart,
    removeFromCart,
    removeFromUserCart,
    updateCartItem,
    updateUserCartItem,
  } = cartActions;
  const [localQuantities, setLocalQuantities] = useState<{
    [key: string]: number;
  }>({});
  const { fetchUserById } = useUserStore();

  const isGuest = !userData;
  const currentCartItems = cartData?.items?.length
    ? cartData.items
    : userData?.cart.items ?? [];
  console.log("cartData", cartData);
  console.log("userData", userData);

  console.log("currentCartItems", currentCartItems);
  const handleClearAll = async () => {
    if (isGuest) {
      clearCart();
    } else {
      clearCart(); // 🟡 Update UI trước
      try {
        await clearUserCart();
      } catch (error) {
        console.error("Failed to clear server cart", error);
        // Nếu fail thì fetch lại cho đúng
        fetchUserById();
      }
    }
  };

  const handleRemove = async (id: string) => {
    if (isGuest) {
      removeFromCart(id);
    } else {
      removeFromCart(id); // 🟡 Update UI trước
      try {
        await removeFromUserCart(id);
      } catch (error) {
        console.error("Failed to remove server cart item", error);
        fetchUserById();
      }
    }
  };
  const handleQuantityChange = (id: string, quantity: number) => {
    setLocalQuantities((prev) => ({ ...prev, [id]: quantity }));
  };

  const handleUpdateQuantity = async (id: string) => {
    const quantity = localQuantities[id];

    if (quantity !== undefined) {
      if (isGuest) {
        updateCartItem(id, quantity);
      } else {
        try {
          if (!isGuest) {
            // Chỉ gọi hàm cập nhật server khi người dùng đã đăng nhập
            await updateUserCartItem(id, quantity);
          }
        } catch (error) {
          console.error("Failed to update cart item", error);
          fetchUserById();
        }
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

      {currentCartItems.length === 0 ? (
        <div className="flex items-center justify-center w-full py-10 text-gray-400">
          Your cart is empty.
        </div>
      ) : (
        currentCartItems.map((item) => (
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

                {localQuantities[item.id] !== undefined &&
                  localQuantities[item.id] !== item.quantity && (
                    <button
                      className="text-xs flex gap-1 items-center text-zinc-400 cursor-pointer hover:underline"
                      onClick={() => handleUpdateQuantity(item.id)}
                    >
                      <SaveIcon size={14} />
                      Update item
                    </button>
                  )}
                <button
                  className="text-xs flex gap-1 items-center text-red-500 cursor-pointer hover:underline"
                  onClick={() => handleRemove(item.id)}
                >
                  <Trash2Icon size={14} />
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SubCart;
