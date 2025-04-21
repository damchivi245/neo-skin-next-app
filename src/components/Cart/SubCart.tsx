import { LocalCart } from "@/store/cartStore";
import QuantityInput from "../ui/quantity-input";
import { formatCurrency } from "@/hooks/formatCurrency";
import Link from "next/link";
import { Cart, User } from "@/app/types/dataType";
import Image from "next/image";

// Type props
type SubCartProps = {
  userData: User | null;
  cartData: Cart | LocalCart;
  cartActions: {
    clearCart: () => void;
    removeFromCart: (id: string) => void;
    removeFromUserCart: (id: string) => void;
    updateCartItem: (id: string, quantity: number) => void;
  };
};

const SubCart = ({ userData, cartData, cartActions }: SubCartProps) => {
  const { clearCart, removeFromCart, removeFromUserCart, updateCartItem } =
    cartActions;

  const isGuest = !userData;
  const currentCartItems = cartData?.items?.length
    ? cartData.items
    : userData?.cart.items ?? [];
  console.log("currentCartItems", currentCartItems);

  const handleRemove = (id: string) => {
    if (isGuest) removeFromCart(id);
    else removeFromUserCart(id);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    updateCartItem(id, quantity);
  };

  return (
    <div className="w-full space-y-2 font-oxygen min-h-[65vh]">
      <button
        className="text-xs cursor-pointer hover:underline"
        onClick={clearCart}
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
                    {formatCurrency(item.totalPrice)}
                  </span>
                </p>
              </div>

              <div className="flex items-center justify-between mt-2">
                <button
                  className="text-xs text-red-500 cursor-pointer hover:underline"
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </button>
                <QuantityInput
                  value={item.quantity}
                  onChange={(val) => handleUpdateQuantity(item.id, val)}
                />
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SubCart;
