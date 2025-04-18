import { Button } from "@mui/material";
import React, { useEffect } from "react";
import QuantityInput from "../ui/quantity-input";
import useCartStore from "@/store/cartStore";
import { formatCurrency } from "@/hooks/formatCurrency";

const SubCart = () => {
  const { fetchCart, cart } = useCartStore();
  console.log("check cart", cart);
  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  return (
    <div className="w-full">
      {cart?.map((cartItem) => (
        <div
          key={cartItem.id}
          className="grid grid-cols-6 gap-4 items-start w-full mb-4"
        >
          {/* Image */}
          <div className="col-span-2">
            <div className="aspect-square bg-gray-200 rounded-md flex items-center justify-center">
              Img
            </div>
          </div>

          {/* Info */}
          <div className="col-span-4 flex flex-col justify-between h-full">
            <div className="space-y-1">
              {/* <h6 className="font-bold text-sm">{ cart.items.}</h6> */}
              <p className="text-gray-500 text-xs">Size</p>
              <p className="text-gray-500 font-oxygen text-xs">
                {cartItem.quantity} x{" "}
                <span className="text-sm font-medium text-black">
                  {formatCurrency(cartItem.totalPrice)}
                </span>
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col items-start justify-between gap-1 pt-2">
              <Button size="small" color="error">
                Remove
              </Button>
              <div className="w-full">
                <QuantityInput />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SubCart;
