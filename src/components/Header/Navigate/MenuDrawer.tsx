"use client";

import CustomIconButton, { ButtonIconData } from "@/components/ui/icon-button";
import SwipeableTemporaryDrawer from "../sidebar";

import Link from "next/link";
import { Menu, Heart, ShoppingCart, Tag } from "lucide-react"; // Thêm các icon cho các mục menu
import { motion } from "framer-motion";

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
      <motion.div
        className="w-[80vw] md:w-[35vw]"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <ul className="p-4 space-y-4 text-lg font-medium">
          <li className="flex items-center gap-3 transition-all hover:text-emerald-500 hover:scale-105">
            <Heart size={20} />
            <Link href="/products/custom-product">Create your own</Link>
          </li>
          <li className="flex items-center gap-3 transition-all hover:text-emerald-500 hover:scale-105">
            <Tag size={20} />
            <Link href="/products">Collections</Link>
          </li>
          <li className="flex items-center gap-3 transition-all hover:text-emerald-500 hover:scale-105">
            <ShoppingCart size={20} />
            <Link href="/products">Brands</Link>
          </li>
        </ul>
      </motion.div>
    </SwipeableTemporaryDrawer>
  );
}
