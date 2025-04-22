"use client";

import SwipeableTemporaryDrawer from "../sidebar";
import { Button } from "@mui/material";
import { formatCurrency } from "@/hooks/formatCurrency";
import useCartStore from "@/store/cartStore";
import { useUserStore } from "@/store/userStore";
import CustomIconButton from "@/components/ui/icon-button";
import SubCart from "@/components/Cart/SubCart";
import { cartBtn } from "./navbar";

export default function CartDrawer() {
  const { user } = useUserStore();
  const {
    cart,
    clearCart,
    clearUserCart,
    removeFromCart,
    removeFromUserCart,
    updateCartItem,
    updateUserCartItem,
  } = useCartStore();

  const currentCart = user?.cart || cart;

  return (
    <SwipeableTemporaryDrawer
      title="My Shopping Cart"
      trigger={
        <CustomIconButton
          button={cartBtn}
          badgeContent={currentCart?.itemCount}
        />
      }
      anchor="right"
      badge={currentCart?.itemCount}
    >
      <div className="w-[100vw] relative md:w-[40vw] h-full flex flex-col">
        <div className="flex-1 px-2 overflow-y-auto">
          <SubCart
            userData={user}
            cartData={
              currentCart || {
                id: "",
                currency: "USD",
                totalDiscount: 0,
                checkoutAmount: 0,
                requiresShipping: false,
                itemCount: 0,
                totalPrice: 0,
                items: [],
              }
            }
            cartActions={{
              clearCart,
              clearUserCart,
              removeFromCart,
              removeFromUserCart,
              updateCartItem,
              updateUserCartItem,
            }}
          />
        </div>

        <div className="sticky bottom-0 z-20 w-full p-2 space-y-4 text-center text-black bg-white border">
          <div className="flex items-center justify-between gap-2">
            <h6 className="font-bold font-sm">Total</h6>
            <p className="font-oxygen">
              {formatCurrency(currentCart?.totalPrice || 0)}
            </p>
          </div>
          <div className="flex flex-col w-full gap-2">
            <Button
              size="small"
              variant="contained"
              className="font-bold uppercase"
            >
              proceed to checkout
            </Button>
            <Button
              size="small"
              variant="contained"
              className="font-bold uppercase"
              color="secondary"
              href="/cart"
            >
              View Shopping Cart
            </Button>
          </div>
        </div>
      </div>
    </SwipeableTemporaryDrawer>
  );
}
