"use client";

import { products } from "@/app/page";
import ProductFilter from "@/components/product/product-filter";
import ProductsList from "@/components/product/products-list";
import React from "react";

const ProductPage = () => {
  return (
    <div className="size-full bg-slate-100 pt-4">
      <div className="mx-6">
        <div className="grid grid-cols-5 gap-3">
          <div className=" col-span-1">
            <ProductFilter />
          </div>
          <div className="col-span-4">
            <ProductsList currentPage={1} products={products} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
