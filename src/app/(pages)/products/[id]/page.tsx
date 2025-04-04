"use client";

import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import PromoBanner from "@/components/Hero/PromoBanner";
import ProductDetail from "@/components/product/product-detail";
import { useParams } from "next/navigation";
import React from "react";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <div className="size-full bg-slate-100 pt-2 space-y-6">
      <div className="container mx-2 md:mx-auto space-y-2">
        <CustomBreadcrumbs />
        <ProductDetail productId={id} />
      </div>
      <PromoBanner />
    </div>
  );
};

export default ProductDetailPage;
