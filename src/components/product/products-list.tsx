"use client";

import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { Product } from "@/app/types/dataType";
import useCartStore from "@/store/cartStore";
import { toast } from "sonner";
import dynamic from "next/dynamic";
import { ProductCard } from "./product-card";
import { useUserStore } from "@/store/userStore";
import Skeleton from "@mui/material/Skeleton";

const ProductPreviewDialog = dynamic(() => import("./product-preview-dialog"), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

type ProductListProps = {
  totalCount: number;
  products?: Product[];
  isLoading?: boolean;
};

const ProductsList: React.FC<ProductListProps> = ({
  products = [],
  totalCount,
  isLoading,
}) => {
  const { user, fetchUserById } = useUserStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const addToCart = useCartStore((state) => state.addToCart);
  const addToUserCart = useCartStore((state) => state.addToUserCart);

  useEffect(() => {
    if (!user) {
      fetchUserById();
    }
  }, [user, fetchUserById]);

  const handleOpenDialog = (product: Product) => setSelectedProduct(product);
  const handleCloseDialog = () => setSelectedProduct(null);

  const handleAddToCart = async (variantId: string, quantity: number) => {
    const variant = selectedProduct?.variants.find((v) => v.id === variantId);
    if (!variant) {
      toast.warning("Vui lòng chọn sản phẩm hợp lệ.");
      return;
    }

    const cartItem = {
      id: crypto.randomUUID(),
      cartId: user?.cart.id || "local",
      variantId,
      variant: { ...variant, product: selectedProduct! },
      quantity,
      totalPrice: (variant.discountedPrice ?? variant.price) * quantity,
      totalDiscount: variant.discountedPrice,
      imageUrl: variant.imageUrl || "",
      customization: {},
    };

    if (user?.cart.id) {
      await addToUserCart(cartItem);
      await fetchUserById();
    } else {
      addToCart(cartItem);
    }

    handleCloseDialog();
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {Array.from({ length: 9 }).map((_, index) => (
          <Skeleton
            key={index}
            variant="rectangular"
            width="100%"
            height={300}
            animation="wave"
            className="rounded-xl"
          />
        ))}
      </div>
    );
  }

  if (!isLoading && products.length === 0) {
    return (
      <div className="flex items-center justify-center w-full text-xl text-gray-500 md:text-6xl h-96">
        No products found.
      </div>
    );
  }

  return (
    <Box
      className="text-gray-800 font-oxygen"
      display="flex"
      flexDirection="column"
      gap={1}
    >
      {!isLoading && (
        <Typography variant="subtitle2" className="text-xs font-semibold">
          Showing {totalCount} products
        </Typography>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {(products || []).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onPreview={handleOpenDialog}
          />
        ))}
      </div>

      {selectedProduct && (
        <ProductPreviewDialog
          product={selectedProduct}
          open={!!selectedProduct}
          onClose={handleCloseDialog}
          onAddToCart={handleAddToCart}
        />
      )}
    </Box>
  );
};

export default ProductsList;
