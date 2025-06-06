/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useProductStore } from "@/store/productStore";
import { useProductsQuery } from "@/hooks/useProductsQuery";
import { Skeleton } from "@mui/material";
import React, { Suspense, lazy } from "react";
import Pagination from "@mui/material/Pagination";

const ProductFilter = lazy(() => import("@/components/product/product-filter"));
const ProductsList = lazy(() => import("@/components/product/products-list"));

const ProductsPage = () => {
  const { filter, currentPage, setFilter, setCurrentPage } = useProductStore();

  const { data, isLoading, isError, error } = useProductsQuery({
    filter: filter || {},
    page: currentPage,
  });

  const products = data?.data || [];
  const totalPages = data ? Math.ceil(data.total / 9) : 0;
  const totalCount = data?.total || 0;

  const handleFilterChange = (selectedFilters: {
    productTypeId: string[];
    brandId: string[];
  }) => {
    const formattedFilter = {
      productTypeId: selectedFilters.productTypeId.join(","),
      brandId: selectedFilters.brandId.join(","),
    };
    const isFilterChanged =
      filter?.productTypeId !== formattedFilter.productTypeId ||
      filter?.brandId !== formattedFilter.brandId;

    if (isFilterChanged) {
      setFilter(formattedFilter);
      setCurrentPage(1); // Chỉ reset page nếu lọc mới
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="pt-4 bg-white size-full">
      <div className="container w-full mx-auto space-y-4">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {/* Filter sidebar */}
          <div className="md:col-span-1">
            <Suspense
              fallback={
                <Skeleton variant="rectangular" width="100%" height={500} />
              }
            >
              <ProductFilter handleFilter={handleFilterChange} />
            </Suspense>
          </div>

          {/* Products list */}
          <div className="w-full md:col-span-3">
            <Suspense
              fallback={Array.from({ length: 9 }).map((_, index) => (
                <Skeleton
                  key={index}
                  variant="rectangular"
                  width="100%"
                  height={350}
                  animation="wave"
                  className="rounded-md"
                />
              ))}
            >
              {isError ? (
                <>{(error as any)?.message || "Lỗi tải sản phẩm"}</>
              ) : (
                <ProductsList
                  totalCount={totalCount}
                  isLoading={isLoading}
                  products={products}
                />
              )}
            </Suspense>
          </div>
        </div>

        {/* Pagination */}
        <Suspense fallback={<Skeleton variant="text" width="50%" />}>
          {totalPages >= 1 && (
            <div className="flex items-center justify-center mt-6">
              <Pagination
                variant="outlined"
                color="primary"
                count={totalPages}
                page={currentPage}
                onChange={(_, page) => handlePageChange(page)}
              />
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
};

export default ProductsPage;
