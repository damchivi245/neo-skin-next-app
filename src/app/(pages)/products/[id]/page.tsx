"use client";

import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import PromoBanner from "@/components/Hero/PromoBanner";
import ProductDetail from "@/components/product/product-detail";
import { useProductStore } from "@/store/productStore";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";
import { CircularProgress } from "@mui/material";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { fetchProductByHandle, productDetail } = useProductStore();

  useEffect(() => {
    fetchProductByHandle(id);
  }, [fetchProductByHandle, id]);

  return (
    <div className="pt-2 space-y-6 size-full bg-slate-100">
      <div className="container mx-2 space-y-2 md:mx-auto">
        <CustomBreadcrumbs />

        {productDetail ? (
          <ProductDetail data={productDetail} />
        ) : (
          <div className="flex items-center justify-center w-full h-screen">
            <CircularProgress size={64} />
          </div>
        )}
      </div>

      <PromoBanner />
    </div>
  );
};

export default ProductDetailPage;
