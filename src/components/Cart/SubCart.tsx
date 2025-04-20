import useCartStore from "@/store/cartStore";
import QuantityInput from "../ui/quantity-input";
import { formatCurrency } from "@/hooks/formatCurrency";
import Link from "next/link";

const SubCart = () => {
  const { cart, clearCart, removeFromCart, updateCartItem } = useCartStore();

  return (
    <div className="w-full space-y-2 font-oxygen min-h-[65vh]">
      <button
        className="text-xs cursor-pointer hover:underline"
        onClick={clearCart}
      >
        Clear All
      </button>

      {cart?.items.length === 0 ? (
        <div className="flex items-center justify-center w-full py-10 text-gray-400">
          Your cart is empty.
        </div>
      ) : (
        cart?.items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-6 gap-3 p-3 transition border rounded-md hover:shadow-sm"
          >
            {/* Image */}
            <div className="col-span-2">
              <div className="relative flex items-center justify-center w-full overflow-hidden bg-gray-100 rounded-md aspect-square">
                Img
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col justify-between col-span-4">
              <div className="space-y-1">
                <Link
                  href={`/products/${item.variant.product.handle}`}
                  className="text-sm font-semibold truncate"
                >
                  {item.variant.product?.productTitle || "Unknown Product"}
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
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
                <QuantityInput
                  value={item.quantity}
                  onChange={(val) => updateCartItem(item.id, val)}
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
