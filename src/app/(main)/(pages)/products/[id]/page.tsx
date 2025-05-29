/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import PromoBanner from "@/components/Hero/PromoBanner";
import ProductDetail from "@/components/product/product-detail";
import { useParams } from "next/navigation";
import { CircularProgress } from "@mui/material";
import { useProductDetailQuery } from "@/hooks/useProductsQuery";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, error } = useProductDetailQuery(id);
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center w-full h-screen">
          <CircularProgress size={64} />
        </div>
      );
    }

    if (isError) {
      return (
        <div className="flex items-center justify-center w-full h-screen">
          <p className="text-red-500">
            {(error as any)?.message || "Có lỗi xảy ra."}
          </p>
        </div>
      );
    }

    if (!data) {
      return (
        <div className="flex items-center justify-center w-full h-screen">
          <p className="text-gray-500">No product found.</p>
        </div>
      );
    }

    return (
      <div className="size-full">
        <ProductDetail data={data.data} />
      </div>
    );
  };

  return (
    <div className="w-full pt-2 space-y-6 overflow-x-hidden bg-slate-100">
      <div className="max-w-screen-xl px-4 mx-2 space-y-2 md:mx-24">
        <CustomBreadcrumbs />
        {renderContent()}
      </div>
      <PromoBanner />
    </div>
  );
};

export default ProductDetailPage;
