"use client";

import CustomIconButton, { ButtonIconData } from "@/components/ui/icon-button";
import SwipeableTemporaryDrawer from "../sidebar";

import Link from "next/link";
import { Menu } from "lucide-react";
const menuBtn: ButtonIconData = {
  btnColor: "inherit",
  btnSize: "medium",
  icon: <Menu />,
};
export default function MenuDrawer() {
  return (
    <SwipeableTemporaryDrawer
      title="Menu"
      trigger={<CustomIconButton button={menuBtn} />}
      anchor="left"
    >
      <div className="w-[80vw] md:w-[35vw]">
        <ul className="p-4 space-y-4">
          <li>
            <Link href="/products">Create your own</Link>
          </li>
          <li>
            <Link href="/collections">Collections</Link>
          </li>
          <li>
            <Link href="/brands">Brands</Link>
          </li>
        </ul>
      </div>
    </SwipeableTemporaryDrawer>
  );
}
