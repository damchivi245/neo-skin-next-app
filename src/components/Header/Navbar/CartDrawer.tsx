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
import Link from "next/link";
import { useSessionUser } from "@/context/sessionContext";

export default function CartDrawer() {
  const { data: session } = useSessionUser();

  const { cart, clearCart, removeFromCart, updateCartItem } = useCartStore();

  const updateCartItemMutation = useUpdateUserCartItemMutation();
  const removeCartItemMutation = useRemoveUserCartItemMutation();
  const clearCartMutation = useClearUserCartMutation();
  const isCartSynced = useCartStore((state) => state.isCartSynced);
  const { data: userCart, isLoading } = useUserCartQuery(
    session?.user.id || "",
    isCartSynced
  );
  if (isLoading) return null;

  const currentCart = userCart || cart;
  const isCartEmpty = !(currentCart?.items?.length ?? 0 > 0);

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
                disabled={!session || !currentCart?.itemCount}
              >
                Proceed to checkout
              </Button>
            </Link>
            <Link href="/cart" passHref legacyBehavior>
              <Button
                size="small"
                variant="contained"
                color="secondary"
                disabled={isCartEmpty}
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
