"use client";

import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import PromoBanner from "@/components/Hero/PromoBanner";
import ProductDetail from "@/components/product/product-detail";
import { useProductStore } from "@/store/productStore";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { fetchProductByHandle, productDetail } = useProductStore();
  console.log("productDetail", productDetail);
  useEffect(() => {
    fetchProductByHandle(id);
  }, [fetchProductByHandle, id]);

  console.log("Check productDetail", productDetail);
  return (
    <div className="pt-2 space-y-6 size-full bg-slate-100">
      <div className="container mx-2 space-y-2 md:mx-auto">
        <CustomBreadcrumbs />
        {productDetail && <ProductDetail data={productDetail} />}
      </div>
      <PromoBanner />
    </div>
  );
};

export default ProductDetailPage;
