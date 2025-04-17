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
    error,
    filter,
    setFilter,
    fetchProducts,

    currentPage,
    setCurrentPage,
  } = useProductStore();

  // const handleFilterChange = (newFilter: { [key: string]: string }) => {
  //   setFilter(newFilter);
  //   fetchProducts(newFilter);
  // };

  const handleFilterChange = (selectedFilters: {
    productTypeId: string[];
    brandId: string[];
  }) => {
    console.log("Selected filters:", selectedFilters);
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
    <div className="size-full bg-slate-100 pt-4">
      <div className="container mx-auto w-full space-y-4">
        <div className="grid grid-cols-5 gap-3 ">
          <div className=" col-span-1">
            <ProductFilter handleFilter={handleFilterChange} />
          </div>
          <div className="col-span-4">
            {error ? (
              <>{error}</>
            ) : loading ? (
              <div className="size-full flex items-center justify-center">
                <CircularProgress size="8rem" />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-4">
                <ProductsList products={products} />
              </div>
            )}
          </div>
        </div>
        <div className=" flex items-center justify-center">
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
