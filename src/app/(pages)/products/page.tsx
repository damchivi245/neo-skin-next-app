"use client";

import { useProductStore } from "@/store/productStore";
import { Skeleton } from "@mui/material";
import React, { Suspense, lazy, useEffect } from "react";

const ProductFilter = lazy(() => import("@/components/product/product-filter"));
const ProductsList = lazy(() => import("@/components/product/products-list"));
const Pagination = lazy(() => import("@mui/material/Pagination"));

const ProductsPage = () => {
  const {
    products,
    loading,
    totalPages,
    currentPage,
    totalCount,
    error,
    filter,
    setFilter,
    fetchProducts,
    setCurrentPage,
  } = useProductStore();

  const handleFilterChange = (selectedFilters: {
    productTypeId: string[];
    brandId: string[];
  }) => {
    const formattedFilter = {
      productTypeId: selectedFilters.productTypeId.join(","),
      brandId: selectedFilters.brandId.join(","),
    };
    setFilter(formattedFilter);
    setCurrentPage(1); // reset page về 1
    fetchProducts(formattedFilter, 1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchProducts(filter, page);
  };

  useEffect(() => {
    fetchProducts(filter);
  }, [fetchProducts, filter]);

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
              fallback={
                <Skeleton variant="rectangular" width="100%" height="100%" />
              }
            >
              {error ? (
                <>{error}</>
              ) : (
                <ProductsList
                  totalCount={totalCount ?? 0}
                  isLoading={loading}
                  products={products}
                />
              )}
            </Suspense>
          </div>
        </div>

        {/* Pagination */}
        <Suspense fallback={<Skeleton variant="text" width="50%" />}>
          {totalPages && totalPages > 1 && (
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
