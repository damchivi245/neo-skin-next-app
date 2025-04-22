"use client";

import { useEffect } from "react";
import { useUserStore } from "@/store/userStore";
import NavLogo from "./NavLogo";
import UserDrawer from "./UserDrawer";
import CartDrawer from "./CartDrawer";
import { ShoppingCartIcon, UserIcon } from "lucide-react";
export const userBtn = {
  btnColor: "primary",
  btnSize: "small",
  icon: <UserIcon />,
} as const;

export const cartBtn = {
  btnColor: "primary",
  btnSize: "small",
  icon: <ShoppingCartIcon />,
} as const;

export default function Navbar() {
  const { user, fetchUserById } = useUserStore();

  useEffect(() => {
    if (user && !user.cart) {
      fetchUserById();
    }
  }, [user, fetchUserById]);

  return (
    <nav className="hidden text-black shadow-md bg-primary-foreground md:block">
      <div className="flex items-center justify-between p-2 mx-8">
        <NavLogo />
        <div className="flex items-center justify-center gap-2">
          <UserDrawer />
          <CartDrawer />
        </div>
      </div>
    </nav>
  );
}
