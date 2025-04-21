"use client";

import { ShoppingCartIcon, UserIcon } from "lucide-react";
import SwipeableTemporaryDrawer from "./sidebar";
import CustomIconButton, { ButtonIconData } from "../ui/icon-button";
import Link from "next/link";
import SubCart from "../Cart/SubCart";
import Login from "../Auth/Login";
import { Button } from "@mui/material";
import SubUser from "../Auth/SubUser";
import useCartStore from "@/store/cartStore";
import { formatCurrency } from "@/hooks/formatCurrency";
import { useUserStore } from "@/store/userStore";
import { useEffect } from "react";

export const userBtn: ButtonIconData = {
  btnColor: "inherit",
  btnSize: "small",
  icon: <UserIcon />,
};

export const cartBtn: ButtonIconData = {
  btnColor: "inherit",
  btnSize: "small",
  icon: <ShoppingCartIcon />,
};

export default function Navbar() {
  const { user, fetchUserById } = useUserStore();

  const {
    cart,
    clearCart,
    updateCartItem,
    removeFromCart,
    removeFromUserCart,
  } = useCartStore(); // 📌 Local Cart

  useEffect(() => {
    fetchUserById();
  }, [fetchUserById]);

  const currentCart = user?.cart || cart;

  return (
    <>
      <nav className="hidden text-black shadow-md bg-primary-foreground md:block">
        <div className="flex items-center justify-between p-2 mx-8 ">
          <Link href={"/"} className="text-xl font-bold font-oxygen">
            NeoSkin
          </Link>
          <div className="flex items-center justify-center gap-2">
            <SwipeableTemporaryDrawer
              title="My Account"
              trigger={<CustomIconButton button={userBtn} />}
              anchor="right"
            >
              <div className=" w-[80vw] md:w-[35vw] p-2">
                {user ? <SubUser userData={user} /> : <Login />}
              </div>
            </SwipeableTemporaryDrawer>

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
                {/* Scrollable content */}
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
                      removeFromCart,
                      removeFromUserCart,
                      updateCartItem,
                    }}
                  />
                </div>

                {/* Fixed bottom */}
                <div className="sticky bottom-0 z-20 w-full p-2 space-y-4 text-center text-black bg-white border">
                  <div className="flex items-center justify-between gap-2">
                    <h6 className="font-bold font-sm">Total</h6>
                    <p className=" font-oxygen">
                      {formatCurrency(currentCart?.totalPrice || 0)}
                    </p>
                  </div>
                  <div className="flex flex-col w-full gap-2 ">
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
          </div>
        </div>
      </nav>
    </>
  );
}
