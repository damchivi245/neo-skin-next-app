"use client";

import { ShoppingCartIcon, UserIcon } from "lucide-react";
import SwipeableTemporaryDrawer from "./sidebar";
import CustomIconButton, { ButtonIconData } from "../ui/icon-button";
import Link from "next/link";
import SubCart from "../Cart/SubCart";
import Login from "../Auth/Login";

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
  return (
    <>
      <nav className="bg-primary-foreground text-black shadow-md md:block hidden">
        <div className=" mx-8 flex items-center justify-between p-2">
          <Link href={"/"} className="text-xl font-bold font-oxygen">
            NeoSkin
          </Link>
          <div className="flex items-center justify-center gap-2">
            <SwipeableTemporaryDrawer
              title="My Account"
              trigger={<CustomIconButton button={userBtn} />}
              anchor="right"
            >
              <div className=" w-[80vw] md:w-[35vw]">
                <Login />
              </div>
            </SwipeableTemporaryDrawer>

            <SwipeableTemporaryDrawer
              title="My Shopping Cart"
              trigger={<CustomIconButton button={cartBtn} badgeContent={2} />}
              anchor="right"
              badge={2}
            >
              <div className="w-[100vw] relative md:w-[45vw] h-screen flex flex-col">
                {/* Scrollable content */}
                <div className="flex-1 overflow-y-auto p-2">
                  <SubCart />
                </div>

                {/* Fixed bottom */}
                <div className="bg-black fixed bottom-0 w-full text-white text-center p-4">
                  <div className="flex justify-between items-center gap-2">
                    <h6 className="font-bold font-sm">Total</h6>
                    <p className=" font-oxygen">Price</p>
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
