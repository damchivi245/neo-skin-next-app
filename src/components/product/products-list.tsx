import Image from "next/image";
import React, { useState } from "react";
import Link from "next/link";
import { Product } from "@/app/types/dataType";
import {
  Box,
  Button,
  FormControlLabel,
  Typography,
  FormControl,
  Radio,
  RadioGroup,
} from "@mui/material";
import { EyeIcon } from "lucide-react";
import AlertDialog from "../Popup/custom-dialog";
import QuantityInput from "../ui/quantity-input";
import HoverZoomImage from "../Popup/HoverZoomImage";
import { formatCurrency } from "@/hooks/formatCurrency";
import useCartStore from "@/store/cartStore";

type ProductListProps = {
  totalCount: number;
  products?: Product[];
};

const ProductsList: React.FC<ProductListProps> = ({
  products = [],
  totalCount,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    products?.[0]?.variants?.[0]?.id || ""
  );

  const [cartQuantity, setCartQuantity] = useState<number>(0);
  console.log("Check cartQuantity", cartQuantity);
  const handleDialogOpen = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleDialogClose = () => {
    setSelectedProduct(null);
  };

  const handleVariantChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedVariantId(event.target.value);
  };

  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    const variant = selectedProduct?.variants.find(
      (v) => v.id === selectedVariantId
    );

    if (!variant) return;

    addToCart({
      id: crypto.randomUUID(),
      cartId: "guest-cart",
      variantId: variant.id,
      quantity: cartQuantity,
      totalPrice: variant.price,
      totalDiscount: 0,
      customization: {},
    });
  };

  return (
    <Box
      gap={1}
      display="flex"
      flexDirection="column"
      className="size-full font-oxygen text-gray-800"
    >
      <Typography
        variant="subtitle2"
        className="font-semibold text-gray-700 text-xs"
      >
        Showing {totalCount} products
      </Typography>

      {products.length === 0 ? (
        <div className="flex items-center justify-center text-xl md:text-6xl text-gray-500 w-full h-96">
          No products found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <Box
              key={product.id}
              className="bg-white overflow-hidden shadow-md border hover:border-emerald-400 transition-shadow duration-300"
            >
              <div className="overflow-hidden group relative">
                <Link href={`/products/${product.handle}`} className="block">
                  <Image
                    width={600}
                    height={600}
                    src={product?.imageUrl || "/images/no-image.png"}
                    alt={product.productTitle}
                    className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                {/* Hover hiển thị nút Eye */}
                <div className="absolute inset-2 size-fit opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <button
                    onClick={() => handleDialogOpen(product)}
                    className="flex items-center justify-center text-gray-800 bg-white hover:bg-emerald-400 transition-all duration-300 transform hover:scale-110 rounded-full size-8 cursor-pointer"
                  >
                    <EyeIcon size={20} />
                  </button>
                </div>
              </div>

              <Box className="p-3 space-y-1">
                <Link
                  href={`/products/${product.handle}`}
                  className="text-base font-semibold text-gray-800 truncate block"
                >
                  {product.productTitle}
                </Link>
                <p className="text-sm text-gray-600">
                  {formatCurrency(product.variants?.[0]?.price || 0, "USD")}
                </p>
              </Box>
            </Box>
          ))}
        </div>
      )}

      {/* Popup Preview */}
      {selectedProduct && (
        <AlertDialog isOpen={!!selectedProduct} onClose={handleDialogClose}>
          <div className="grid grid-cols-1 md:grid-cols-7 gap-6">
            <div className="col-span-3">
              <HoverZoomImage
                width={1000}
                height={1000}
                className="w-full h-96 object-cover cursor-zoom-in"
                src={`${selectedProduct.imageUrl}` || "/images/no-image.png"}
                alt={selectedProduct.productTitle}
                scaleAmount={1.5}
                translateAmount={200}
                strength="strong"
              />
            </div>
            <div className="col-span-4 space-y-4">
              <div className="space-y-2">
                <h1 className="text-2xl font-bold font-oxygen">
                  {selectedProduct.productTitle}
                </h1>
                <p className="text-lg font-oxygen">
                  {formatCurrency(
                    selectedProduct.variants.find(
                      (v) => v.id === selectedVariantId
                    )?.price ?? selectedProduct.variants[0].price,
                    "USD"
                  )}
                </p>

                <div className="w-full">
                  <Typography variant="subtitle1" fontWeight="bold">
                    SELECT
                  </Typography>
                  <FormControl fullWidth>
                    <RadioGroup
                      row
                      name="variant"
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
              </div>

              <div className="flex gap-3 items-center justify-baseline">
                <QuantityInput onChange={(val) => setCartQuantity(val)} />
                <Button
                  onClick={handleAddToCart}
                  className="w-full uppercase text-white"
                  size="small"
                  variant="contained"
                  sx={{
                    font: "inherit",
                    color: "white",
                  }}
                >
                  Add to cart
                </Button>
              </div>
              <div className="space-y-3 font-oxygen text-xs">
                <p>
                  By purchasing you agree to our{" "}
                  <span className="font-bold"> Terms and Conditions</span>
                </p>
                <ul className="list-disc pl-6">
                  <li>Production time of 2 - 3 business days.</li>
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
