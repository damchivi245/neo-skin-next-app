"use client";

import Cart from "@/components/Cart/Cart";
import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import PromoBanner from "@/components/Hero/PromoBanner";
import React from "react";

const CartPage = () => {
  return (
    <div className=" size-full space-y-4 text-gray-800 ">
      <div className=" mx-3 md:mx-4 space-y-3">
        <CustomBreadcrumbs />
        <Cart />
      </div>
      <PromoBanner />
    </div>
  );
};

export default CartPage;
