"use client";

import Cart from "@/components/Cart/Cart";
import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import PromoBanner from "@/components/Hero/PromoBanner";
import React from "react";

const CartPage = () => {
  return (
    <div className="space-y-4 text-gray-800  size-full">
      <div className="h-full mx-3 space-y-3 md:mx-4">
        <CustomBreadcrumbs />
        <Cart />
      </div>
      <PromoBanner />
    </div>
  );
};

export default CartPage;
