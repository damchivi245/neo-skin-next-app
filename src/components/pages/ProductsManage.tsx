/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useCallback, useEffect } from "react";
import dynamic from "next/dynamic";

import type { ReactNode } from "react";
import { Plus } from "lucide-react";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Search,
  Package,
  TrendingUp,
  AlertTriangle,
  Download,
  Upload,
} from "lucide-react";
import { Button, Input } from "@mui/material";
import {
  useCreateProduct,
  useProductsQuery,
  // useUpdateProduct,
  // useDeleteProduct,
  useProductTypesQuery,
  useBrandsQuery,
} from "@/hooks/useProductsQuery";
import { Product } from "@/app/types/dataType";
import { useProductStore } from "@/store/productStore";
import { Pagination } from "../Footer/Panigation";
import { ProductTableView } from "../product/ProductTableView";
import { ProductCardView } from "../product/ProductCardView";
import AddProductDialog from "../Popup/AddProductDialog";

interface Stats {
  title: string;
  value: string;
  icon: ReactNode;
  desc: string;
}

const StatCard = ({ title, value, icon, desc }: Stats) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
      <CardTitle className="text-xs font-medium sm:text-sm">{title}</CardTitle>
      {icon}
    </CardHeader>
    <CardContent>
      <div className="text-lg font-bold sm:text-2xl">{value}</div>
      <p className="text-xs text-muted-foreground">{desc}</p>
    </CardContent>
  </Card>
);

export default function ProductManagement() {
  const { filter, currentPage, setFilter, setCurrentPage } = useProductStore();

  const { data } = useProductsQuery({
    filter: filter || {},
    page: currentPage,
  });

  const products = data?.data || [];
  const createProduct = useCreateProduct();
  // const updateProduct = useUpdateProduct();
  // const deleteProduct = useDeleteProduct();
  const { data: productTypes } = useProductTypesQuery();
  const { data: brands } = useBrandsQuery();
  const [searchTerm, setSearchTerm] = useState("");
  const [brandFilter, setBrandFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  //   const [currentPage, setCurrentPage] = useState(1);

  const [newProduct, setNewProduct] = useState<Product>({
    id: "",
    productId: "",
    productTitle: "",
    description: "",
    brandId: "",
    dimensions: "",
    productTypeId: "",
    productType: {
      id: "",
      ProductTypeTitle: "",
      description: "",
      imageUrl: "",
    },
    brand: {
      id: "",
      BrandsTitle: "",
      description: "",
      imageUrl: "",
    },
    handle: "",
    model3d: "",
    vendor: "",
    imageUrl: "",
    Colors: [],
    variants: [
      {
        id: "",
        variantId: "",
        VariantTitle: "",
        sku: "",
        price: "",
        isCustom: false,
        discountedPrice: "",
        grams: 0,
        requiresShipping: false,
        taxable: false,
        imageUrl: "",
        productId: "",
      },
    ],
  });

  const filteredProducts = products?.filter((product) => {
    const matchesSearch = product.productTitle
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesBrand =
      brandFilter === "all" || product.brand.id === brandFilter;
    const matchesType =
      typeFilter === "all" || product.productType.id === typeFilter;

    return matchesSearch && matchesBrand && matchesType;
  });

  // Pagination calculations
  const totalItems = filteredProducts?.length ?? 0;
  const totalPages = data ? Math.ceil(data.total / 9) : 0;
  const totalCount = data?.total || 0;

  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;
  // const products = filteredProducts?.slice(startIndex, endIndex);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, typeFilter, brandFilter, setCurrentPage]);

  const allBrands =
    brands?.data?.map((b) => b.BrandsTitle).filter(Boolean) ?? [];

  const allTypes =
    productTypes?.data?.map((t) => t.ProductTypeTitle).filter(Boolean) ?? [];

  useEffect(() => {
    const filterObj = {
      brandId: brandFilter === "all" ? "" : brandFilter,
      productTypeId: typeFilter === "all" ? "" : typeFilter,
    };
    setFilter(filterObj);
    setCurrentPage(1);
  }, [brandFilter, typeFilter, setCurrentPage, setFilter]);

  const handleAddProduct = async () => {
    const product: Product = {
      id: Date.now().toString(),
      productId: crypto.randomUUID(),
      productTitle: newProduct.productTitle,
      description: newProduct.description,
      brandId: newProduct.brand.id,
      brand: {
        id: newProduct.brand.id,
        BrandsTitle: newProduct.brand.BrandsTitle,
        description: newProduct.brand.description,
        imageUrl: newProduct.brand.imageUrl,
      },
      dimensions: "", // lấy từ newProduct nếu có
      productTypeId: newProduct.productType.id,
      productType: {
        id: newProduct.productType.id,
        ProductTypeTitle: newProduct.productType.ProductTypeTitle,
        description: newProduct.productType.description,
        imageUrl: newProduct.productType.imageUrl,
      },

      vendor: "",
      handle: "",
      model3d: "",
      imageUrl: "/placeholder.svg?height=60&width=60",
      Colors: [],
      variants: [
        {
          id: "",
          variantId: "",
          VariantTitle: "",
          sku: "",
          price: "",
          isCustom: false,
          discountedPrice: "",
          grams: 0,
          requiresShipping: false,
          taxable: false,
          imageUrl: "",
          productId: "",
        },
      ],
    };
    createProduct.mutate(product);

    setNewProduct({
      id: "",
      productId: "",
      productTitle: "",
      description: "",
      brandId: "",
      dimensions: "",
      productTypeId: "",
      productType: {
        id: "",
        ProductTypeTitle: "",
        description: "",
        imageUrl: "",
      },
      brand: {
        id: "",
        BrandsTitle: "",
        description: "",
        imageUrl: "",
      },
      handle: "",
      model3d: "",
      vendor: "",
      imageUrl: "",
      Colors: [],
      variants: [
        {
          id: "",
          variantId: "",
          VariantTitle: "",
          sku: "",
          price: "",
          isCustom: false,
          discountedPrice: "",
          grams: 0,
          requiresShipping: false,
          taxable: false,
          imageUrl: "",
          productId: "",
        },
      ],
    });

    setIsAddDialogOpen(false);
  };

  const handleDeleteProduct = useCallback((id: string) => {
    // setProducts(products.filter((p) => p.id !== id));
    console.log("id", id);
  }, []);

  const handleSelectProduct = useCallback((id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  }, []);

  const handleSelectAll = () => {
    const currentPageIds = products?.map((p) => p.id);
    const allCurrentSelected = currentPageIds?.every((id) =>
      selectedProducts.includes(id)
    );

    if (allCurrentSelected) {
      setSelectedProducts((prev) =>
        prev.filter((id) => !currentPageIds?.includes(id))
      );
    } else {
      setSelectedProducts((prev) => [
        ...new Set([...prev, ...(currentPageIds ?? [])]),
      ]);
    }
  };

  const stats: Stats[] = [
    {
      title: "Total Products",
      value: `${totalCount}`,
      icon: <Package className="w-3 h-3 sm:h-4 sm:w-4 text-muted-foreground" />,
      desc: "+2 from last month",
    },
    {
      title: "Active Products",
      value: "value",
      icon: (
        <TrendingUp className="w-3 h-3 sm:h-4 sm:w-4 text-muted-foreground" />
      ),
      desc: `% of total`,
    },
    {
      title: "Out of Stock",
      value: "value",
      icon: (
        <AlertTriangle className="w-3 h-3 sm:h-4 sm:w-4 text-muted-foreground" />
      ),
      desc: "Requires attention",
    },
    {
      title: "Total Value",
      value: "value",
      icon: (
        <TrendingUp className="w-3 h-3 sm:h-4 sm:w-4 text-muted-foreground" />
      ),
      desc: "Inventory value",
    },
  ];

  return (
    <div className="size-full font-sans bg-gray-50">
      {/* Header */}
      <div className=" bg-white border-b">
        <div className="flex items-center px-4 h-14 sm:h-16 sm:px-6">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 sm:h-6 sm:w-6 md:h-8 md:w-8" />
            <h1 className="text-lg font-semibold sm:text-xl md:text-2xl">
              Product Management
            </h1>
          </div>
        </div>
      </div>

      <div className="p-2 space-y-4 sm:p-3 sm:space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, i) => (
            <StatCard key={i} {...item} />
          ))}
        </div>

        {/* Filters and Actions */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="text-lg sm:text-xl">Products</CardTitle>
                  <CardDescription className="text-sm">
                    Manage your product inventory and details
                  </CardDescription>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="flex gap-2">
                    <Button
                      variant="outlined"
                      size="small"
                      className="flex-1 sm:flex-none"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      <span className="hidden sm:inline">Import</span>
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      className="flex-1 sm:flex-none"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      <span className="hidden sm:inline">Export</span>
                    </Button>
                  </div>
                  <Button
                    variant="contained"
                    className="uppercase"
                    onClick={() => setIsAddDialogOpen(true)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">Add Product</span>
                  </Button>
                  <AddProductDialog
                    isOpen={isAddDialogOpen}
                    onOpenChange={setIsAddDialogOpen}
                    newProduct={newProduct}
                    setNewProduct={setNewProduct}
                    allBrands={allBrands}
                    allTypes={allTypes}
                    products={products}
                    handleAddProduct={handleAddProduct}
                  />
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {/* Search and Filters */}
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={brandFilter} onValueChange={setBrandFilter}>
                    <SelectTrigger className="w-full sm:w-[150px]">
                      <SelectValue placeholder="Brand" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Brands</SelectItem>
                      {brands?.data?.map((brand) => (
                        <SelectItem key={brand.id} value={brand.id}>
                          {brand.BrandsTitle}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-full sm:w-[130px]">
                      <SelectValue placeholder="Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {productTypes?.data?.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.ProductTypeTitle}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {selectedProducts.length > 0 && (
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <span className="text-sm text-muted-foreground">
                    {selectedProducts.length} selected{" "}
                    {selectedProducts.length !==
                      products.filter((p) => selectedProducts.includes(p.id))
                        .length &&
                      `(${
                        products.filter((p) => selectedProducts.includes(p.id))
                          .length
                      } on this page)`}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      variant="outlined"
                      size="small"
                      className="flex-1 sm:flex-none"
                    >
                      Bulk Edit
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      className="flex-1 sm:flex-none"
                    >
                      Delete Selected
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Desktop Table View */}
            <ProductTableView
              products={products}
              selectedProducts={selectedProducts}
              handleSelectAll={handleSelectAll}
              handleSelectProduct={handleSelectProduct}
              handleDeleteProduct={handleDeleteProduct}
            />
            {/* Mobile/Tablet Card View */}
            <ProductCardView
              products={products}
              selectedProducts={selectedProducts}
              handleSelectProduct={handleSelectProduct}
              handleDeleteProduct={handleDeleteProduct}
            />
            {/* Pagination Controls */}
            <Pagination
              totalItems={totalItems}
              currentPage={currentPage}
              totalPages={totalPages}
              itemsPerPage={itemsPerPage}
              setItemsPerPage={setItemsPerPage}
              setCurrentPage={setCurrentPage}
            />

            {filteredProducts.length === 0 && (
              <div className="py-12 text-center">
                <Package className="w-12 h-12 mx-auto text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold">
                  No products found
                </h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
