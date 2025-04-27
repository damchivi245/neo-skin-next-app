"use client";

import SwipeableTemporaryDrawer from "../sidebar";
import { Button } from "@mui/material";
import { formatCurrency } from "@/hooks/formatCurrency";
import CustomIconButton from "@/components/ui/icon-button";
import SubCart from "@/components/Cart/SubCart";
import { cartBtn } from "./navbar";
import {
  useClearUserCartMutation,
  useRemoveUserCartItemMutation,
  useUpdateUserCartItemMutation,
  useUserCartQuery,
} from "@/hooks/useUserCartQuery";
import useCartStore from "@/store/cartStore";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function CartDrawer() {
  const { data: session } = useSession();

  const { cart, clearCart, removeFromCart, updateCartItem } = useCartStore();
  const { data: userCart, isLoading } = useUserCartQuery(
    session?.user.id || ""
  );
  const updateCartItemMutation = useUpdateUserCartItemMutation();
  const removeCartItemMutation = useRemoveUserCartItemMutation();
  const clearCartMutation = useClearUserCartMutation();

  if (isLoading) return null; // loading UI nếu cần

  const currentCart = userCart || cart; // Nếu có userCart thì dùng, không thì lấy cartStore
  console.log("currentCart", currentCart);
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
            userData={session?.user || null}
            cartData={currentCart}
            cartActions={{
              clearCart,
              clearCartMutation,
              removeFromCart,
              removeCartItemMutation,
              updateCartItem,
              updateCartItemMutation,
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
            <Link href="/checkout" passHref legacyBehavior>
              <Button
                size="small"
                variant="contained"
                className="font-bold uppercase"
              >
                Proceed to checkout
              </Button>
            </Link>
            <Link href="/cart" passHref legacyBehavior>
              <Button
                size="small"
                variant="contained"
                className="font-bold uppercase"
                color="secondary"
              >
                View Shopping Cart
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </SwipeableTemporaryDrawer>
  );
}
