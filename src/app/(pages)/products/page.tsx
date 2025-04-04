"use client";

import { products } from "@/app/page";
import ProductsList from "@/components/product/products-list";
import React from "react";

const ProductPage = () => {
  return (
    <div className="size-full bg-slate-100 pt-2">
      <ProductsList currentPage={1} products={products} />
    </div>
  );
};

export default ProductPage;
