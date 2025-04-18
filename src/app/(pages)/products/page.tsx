"use client";

import ProductFilter from "@/components/product/product-filter";
import ProductsList from "@/components/product/products-list";
import { useProductStore } from "@/store/productStore";
import { CircularProgress, Pagination } from "@mui/material";
import React, { useEffect } from "react";

const ProductPage = () => {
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
    setFilter({
      productTypeId: selectedFilters.productTypeId.join(","),
      brandId: selectedFilters.brandId.join(","),
    });
    fetchProducts({
      productTypeId: selectedFilters.productTypeId.join(","),
      brandId: selectedFilters.brandId.join(","),
    });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchProducts(filter, page);
  };
  useEffect(() => {
    fetchProducts(filter);
  }, [fetchProducts, filter]);

  return (
    <div className="size-full bg-white pt-4">
      <div className="container mx-auto w-full space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Filter sidebar */}
          <div className="md:col-span-1">
            <ProductFilter handleFilter={handleFilterChange} />
          </div>

          {/* Products list */}
          <div className="md:col-span-3 w-full">
            {error ? (
              <>{error}</>
            ) : loading ? (
              <div className="size-full flex items-center justify-center">
                <CircularProgress size="4rem" />
              </div>
            ) : (
              <ProductsList totalCount={totalCount ?? 0} products={products} />
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center mt-6">
          <Pagination
            variant="outlined"
            color="primary"
            count={totalPages}
            page={currentPage}
            onChange={(_, page) => handlePageChange(page)}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
