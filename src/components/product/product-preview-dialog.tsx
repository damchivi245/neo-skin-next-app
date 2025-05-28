"use client";

import { Product } from "@/app/types/dataType";
import { formatCurrency } from "@/hooks/formatCurrency";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { useState } from "react";
import AlertDialog from "../Popup/custom-dialog";
import HoverZoomImage from "../Popup/HoverZoomImage";
import QuantityInput from "../ui/quantity-input";
import ProductReview from "./product-review";
import { useFetchReviews } from "@/hooks/useReviewQuery";

type Props = {
  product: Product;
  open: boolean;
  onClose: () => void;
  onAddToCart: (variantId: string, quantity: number) => void;
};

const ProductPreviewDialog = ({
  product,
  open,
  onClose,
  onAddToCart,
}: Props) => {
  const { data: reviews, isLoading } = useFetchReviews(product.id);

  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants?.[0]?.id || ""
  );
  const [quantity, setQuantity] = useState(1);

  const selectedVariant = product.variants.find(
    (v) => v.id === selectedVariantId
  );

  const handleAdd = () => {
    if (selectedVariant) {
      onAddToCart(selectedVariant.id, quantity);
      onClose();
    }
  };

  return (
    <AlertDialog isOpen={open} onClose={onClose}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-7">
        {/* Image */}
        <div className="col-span-3">
          <HoverZoomImage
            src={product.imageUrl || "/images/no-image.png"}
            alt={product.productTitle}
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
          <h4 className="text-3xl font-bold">{product.productTitle}</h4>

          <div className="flex items-center justify-start gap-2 text-xl">
            <p className="text-gray-500 line-through">
              {formatCurrency(
                selectedVariant?.price ?? product.variants[0].price,
                "USD"
              )}
            </p>
            <p className="font-bold text-red-600">
              {formatCurrency(
                selectedVariant?.discountedPrice ??
                  product.variants[0].discountedPrice,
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
                onChange={(e) => setSelectedVariantId(e.target.value)}
                sx={{ gap: 1, flexWrap: "wrap" }}
              >
                {product.variants.map((variant) => (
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
              value={quantity}
              onChange={(val) => setQuantity(val)}
            />
            <Button
              onClick={handleAdd}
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
            <ProductReview data={reviews} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </AlertDialog>
  );
};

export default ProductPreviewDialog;
