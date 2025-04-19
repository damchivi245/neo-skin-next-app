"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Box,
  Button,
  Typography,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  CircularProgress,
} from "@mui/material";
import { EyeIcon } from "lucide-react";
import { Product } from "@/app/types/dataType";
import AlertDialog from "../Popup/custom-dialog";
import HoverZoomImage from "../Popup/HoverZoomImage";
import QuantityInput from "../ui/quantity-input";
import { formatCurrency } from "@/hooks/formatCurrency";
import useCartStore from "@/store/cartStore";
import { toast } from "sonner";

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
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string>("");
  const [cartQuantity, setCartQuantity] = useState<number>(1);

  const addToCart = useCartStore((state) => state.addToCart);

  const handleOpenDialog = (product: Product) => {
    setSelectedProduct(product);
    setSelectedVariantId(product.variants?.[0]?.id || "");
    setCartQuantity(1);
  };

  const handleCloseDialog = () => setSelectedProduct(null);

  const handleVariantChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedVariantId(event.target.value);
  };

  const selectedVariant = selectedProduct?.variants.find(
    (v) => v.id === selectedVariantId
  );

  const handleAddToCart = () => {
    if (!selectedVariant || cartQuantity <= 0) {
      toast.warning("Vui lòng chọn sản phẩm và số lượng hợp lệ.");
      return;
    }

    addToCart({
      id: crypto.randomUUID(),
      cartId: "local",
      variantId: selectedVariant.id,
      variant: {
        ...selectedVariant,
        product: selectedProduct!,
      },
      quantity: cartQuantity,
      totalPrice:
        (selectedVariant.discountedPrice ?? selectedVariant.price) *
        cartQuantity,
      totalDiscount: selectedVariant.discountedPrice,
      imageUrl: selectedVariant.imageUrl || "",
      customization: {},
    });

    handleCloseDialog();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center size-full">
        <CircularProgress size="6rem" />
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
      <Typography variant="subtitle2" className="text-xs font-semibold">
        Showing {totalCount} products
      </Typography>

      {isLoading && products.length === 0 ? (
        <div className="flex items-center justify-center w-full text-xl text-gray-500 md:text-6xl h-96">
          No products found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {products.map((product) => (
            <Box
              key={product.id}
              className="overflow-hidden transition-shadow bg-white border shadow-md hover:border-emerald-400"
            >
              <div className="relative overflow-hidden group">
                <Link href={`/products/${product.handle}`} className="block">
                  <Image
                    src={product.imageUrl || "/images/no-image.png"}
                    alt={product.productTitle}
                    width={600}
                    height={600}
                    className="object-cover w-full transition-transform h-60 group-hover:scale-105"
                  />
                </Link>
                <button
                  onClick={() => handleOpenDialog(product)}
                  className="absolute z-10 flex items-center justify-center p-1 transition-opacity bg-white rounded-full opacity-0 cursor-pointer inset-2 size-fit group-hover:opacity-100 hover:bg-emerald-400 hover:scale-110"
                >
                  <EyeIcon size={20} />
                </button>
              </div>

              <Box p={3} className="space-y-1">
                <Link
                  href={`/products/${product.handle}`}
                  className="block text-base font-semibold text-gray-800 truncate"
                >
                  {product.productTitle}
                </Link>
                <div className="flex items-center justify-start gap-2">
                  <p className="text-sm text-gray-600 line-through">
                    {formatCurrency(product.variants?.[0]?.price || 0, "USD")}
                  </p>
                  <p className="text-sm font-bold text-red-600">
                    {formatCurrency(
                      product.variants?.[0]?.discountedPrice || 0,
                      "USD"
                    )}
                  </p>
                </div>
              </Box>
            </Box>
          ))}
        </div>
      )}

      {/* Popup Preview */}
      {selectedProduct && (
        <AlertDialog isOpen onClose={handleCloseDialog}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-7">
            {/* Image */}
            <div className="col-span-3">
              <HoverZoomImage
                src={selectedProduct.imageUrl || "/images/no-image.png"}
                alt={selectedProduct.productTitle}
                width={1000}
                height={1000}
                className="object-cover w-full h-96 cursor-zoom-in"
                scaleAmount={1.5}
                translateAmount={200}
                strength="strong"
              />
            </div>

            {/* Info */}
            <div className="col-span-4 space-y-2 font-oxygen">
              <h4 className="text-3xl font-bold">
                {selectedProduct.productTitle}
              </h4>
              <div className="flex items-center justify-start gap-2 text-xl">
                <p className="text-gray-500 line-through">
                  {formatCurrency(
                    selectedVariant?.price ?? selectedProduct.variants[0].price,
                    "USD"
                  )}
                </p>
                <p className="font-bold text-red-600">
                  {formatCurrency(
                    selectedVariant?.discountedPrice ??
                      selectedProduct.variants[0].discountedPrice,
                    "USD"
                  )}
                </p>
              </div>

              {/* Variant chọn */}
              <div className="w-full">
                <div className="font-bold">SELECT</div>
                <FormControl fullWidth>
                  <RadioGroup
                    row
                    value={selectedVariantId}
                    onChange={handleVariantChange}
                    sx={{ gap: 1, flexWrap: "wrap" }}
                  >
                    {selectedProduct.variants.map((variant) => (
                      <FormControlLabel
                        key={variant.id}
                        value={variant.id}
                        control={<Radio sx={{ display: "none" }} />}
                        label={
                          <Box
                            sx={{
                              minWidth: 100,
                              px: 2,
                              py: 1,
                              border: "2px solid",
                              borderColor:
                                selectedVariantId === variant.id
                                  ? "primary.main"
                                  : "grey.300",
                              borderRadius: 1,
                              textAlign: "center",
                              cursor: "pointer",
                              color:
                                selectedVariantId === variant.id
                                  ? "primary.main"
                                  : "text.primary",
                              transition: "all 0.2s",
                            }}
                          >
                            {variant.VariantTitle}
                          </Box>
                        }
                        sx={{ m: 0 }}
                      />
                    ))}
                  </RadioGroup>
                </FormControl>
              </div>

              {/* Quantity + Add to Cart */}
              <div className="flex items-center gap-3">
                <QuantityInput
                  value={cartQuantity}
                  onChange={(val) => setCartQuantity(val)}
                />
                <Button
                  onClick={handleAddToCart}
                  variant="contained"
                  className="w-full uppercase"
                  disabled={!selectedVariant}
                >
                  Add to cart
                </Button>
              </div>

              {/* Mô tả */}
              <div className="space-y-2 text-xs text-gray-600">
                <p>
                  By purchasing you agree to our{" "}
                  <span className="font-bold">Terms and Conditions</span>.
                </p>
                <ul className="pl-6 list-disc">
                  <li>Production time of 2-3 business days.</li>
                  <li>International shipping takes 10-14 business days.</li>
                </ul>
              </div>
            </div>
          </div>
        </AlertDialog>
      )}
    </Box>
  );
};

export default ProductsList;
