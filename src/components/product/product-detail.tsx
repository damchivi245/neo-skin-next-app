import React, { useState, useMemo, useCallback } from "react";
import QuantityInput from "../ui/quantity-input";
import Button from "@mui/material/Button";
import ProductCarousel from "./products-carousel";
import { products } from "@/app/page";
import { Product } from "@/app/types/dataType";
import {
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  Box,
} from "@mui/material";
import HoverZoomImage from "../Popup/HoverZoomImage";
import { formatCurrency } from "@/hooks/formatCurrency";
import useCartStore from "@/store/cartStore";
import { toast } from "sonner";
import ProductSpecs from "./product-specs ";

type ProductProps = {
  data: Product | null;
};

const ProductDetail: React.FC<ProductProps> = ({ data }) => {
  // useState for selected variant and cart quantity
  const [selectedVariantId, setSelectedVariantId] = useState(
    data?.variants?.[0]?.id || ""
  );
  const [cartQuantity, setCartQuantity] = useState<number>(1);

  // useCartStore hook to interact with cart
  const addToCart = useCartStore((state) => state.addToCart);

  // useMemo to prevent unnecessary recalculations
  const selectedVariant = useMemo(() => {
    return data?.variants.find((v) => v.id === selectedVariantId);
  }, [data?.variants, selectedVariantId]);

  // useCallback to memoize the add to cart function
  const handleAddToCart = useCallback(() => {
    if (!selectedVariantId || cartQuantity <= 0) {
      toast.warning("Vui lòng chọn sản phẩm và số lượng hợp lệ.");
      return;
    }

    addToCart({
      id: crypto.randomUUID(),
      cartId: "local",
      variantId: selectedVariant?.id || "",
      variant: {
        id: selectedVariant?.id || "",
        product: data!,
        variantId: selectedVariant?.variantId || BigInt(0),
        VariantTitle: selectedVariant?.VariantTitle || "Default Title",
        sku: selectedVariant?.sku ?? "Default SKU",
        price: selectedVariant?.price ?? 0,
        discountedPrice: selectedVariant?.discountedPrice ?? 0,
        grams: selectedVariant?.grams ?? 0,
        requiresShipping: selectedVariant?.requiresShipping ?? false,
        taxable: selectedVariant?.taxable ?? false,
        imageUrl: selectedVariant?.imageUrl ?? "",
        productId: selectedVariant?.productId ?? "",
      },
      quantity: cartQuantity,
      totalPrice:
        (selectedVariant?.discountedPrice ?? selectedVariant?.price) *
        cartQuantity,
      totalDiscount: selectedVariant?.discountedPrice,
      imageUrl: selectedVariant?.imageUrl || "",
      customization: {},
    });
  }, [selectedVariantId, cartQuantity, selectedVariant, addToCart, data]);

  // Lazy loading image component
  const imageSrc = data?.imageUrl || "/images/banner.webp";

  return (
    <div className="space-y-6 size-full">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-7">
        <div className="col-span-3">
          <HoverZoomImage
            width={1000}
            height={1000}
            className="object-cover w-full h-96 cursor-zoom-in"
            src={imageSrc}
            alt={data?.productTitle || ""}
            scaleAmount={1.5}
            translateAmount={200}
            strength="strong"
            loading="lazy" // Lazy load image
          />
        </div>

        <div className="col-span-4 space-y-4">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold font-oxygen">
              {data?.productTitle}
            </h1>

            <div className="flex items-center justify-start gap-2 font-oxygen">
              <p className="text-gray-600 line-through ">
                {formatCurrency(
                  selectedVariant?.price ?? data?.variants[0].price,
                  "USD"
                )}
              </p>
              <p className="font-bold text-red-600 ">
                {formatCurrency(
                  selectedVariant?.discountedPrice ??
                    data?.variants[0].discountedPrice,
                  "USD"
                )}
              </p>
            </div>

            <div className="w-full">
              <Typography variant="subtitle1" fontWeight="bold">
                SELECT
              </Typography>
              <FormControl fullWidth>
                <RadioGroup
                  row
                  name="variant"
                  value={selectedVariantId}
                  onChange={(e) => setSelectedVariantId(e.target.value)}
                  sx={{ gap: 1, flexWrap: "wrap" }}
                >
                  {data?.variants.map((variant) => (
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

          <div className="flex items-center gap-3 justify-baseline">
            <QuantityInput
              value={cartQuantity}
              onChange={(val) => setCartQuantity(val)}
            />
            <Button
              onClick={handleAddToCart}
              disabled={!selectedVariant}
              className="w-full text-white uppercase"
              size="small"
              variant="contained"
              sx={{ font: "inherit", color: "white" }}
            >
              Add to cart
            </Button>
          </div>

          <div className="space-y-3 text-xs font-oxygen">
            <p>
              By purchasing you agree to our{" "}
              <span className="font-bold"> Terms and Conditions</span>
            </p>
            <ul className="pl-6 list-disc">
              <li>Production time of 2 - 3 business days.</li>
              <li>International shipping takes 10-14 business days.</li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold">Product Infomation</h2>
        <p className="text-gray-700 font-oxygen">{data?.description}</p>
      </div>

      <ProductCarousel products={products} />

      <ProductSpecs data={data!} selectedVariantId={selectedVariantId} />
    </div>
  );
};

export default ProductDetail;
