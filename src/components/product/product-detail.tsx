import React, { useState, useMemo } from "react";
import QuantityInput from "../ui/quantity-input";
import Button from "@mui/material/Button";
import ProductCarousel from "./products-carousel";
import { Product } from "@/app/types/dataType";
import {
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box,
} from "@mui/material";
import HoverZoomImage from "../Popup/HoverZoomImage";
import { formatCurrency } from "@/hooks/formatCurrency";
import useCartStore from "@/store/cartStore";
import { toast } from "sonner";
import ProductSpecs from "./product-specs ";
import { useSession } from "next-auth/react";
import {
  useAddToUserCartMutation,
  useUserCartQuery,
} from "@/hooks/useUserCartQuery";
import { useProductsQuery } from "@/hooks/useProductsQuery";

type ProductProps = {
  data: Product | null;
};

const ProductDetail: React.FC<ProductProps> = ({ data }) => {
  const { data: session } = useSession();
  const { data: userCart } = useUserCartQuery(session?.user.id || "");
  const { data: productsData } = useProductsQuery({
    filter: data
      ? { brandId: data.brand.id, productTypeId: data.productTypeId }
      : undefined,
  });
  const [selectedVariantId, setSelectedVariantId] = useState(
    data?.variants?.[0]?.id || ""
  );
  const [cartQuantity, setCartQuantity] = useState<number>(1);
  const addToCart = useCartStore((state) => state.addToCart);
  const AddToCartMutation = useAddToUserCartMutation();

  const selectedVariant = useMemo(
    () => data?.variants.find((v) => v.id === selectedVariantId),
    [data, selectedVariantId]
  );

  const handleAddToCart = async () => {
    if (!selectedVariant || cartQuantity <= 0) {
      toast.warning("Vui lòng chọn sản phẩm và số lượng hợp lệ.");
      return;
    }
    const cartItem = {
      id: crypto.randomUUID(),
      cartId: userCart?.id ?? "local",
      variantId: selectedVariant.id,
      variant: { ...selectedVariant, product: data as Product },
      quantity: cartQuantity,
      totalPrice:
        (selectedVariant.discountedPrice ?? selectedVariant.price) *
        cartQuantity,
      totalDiscount: selectedVariant.discountedPrice,
      imageUrl: selectedVariant.imageUrl,
      customization: {},
    };

    if (userCart?.id) {
      const res = await AddToCartMutation.mutateAsync(cartItem);
      toast.success(res.message);
    } else {
      addToCart(cartItem);
    }
  };

  const imageSrc = data?.imageUrl || "/images/no-image.png";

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
            onError={(e) => (e.currentTarget.src = "/images/banner.webp")}
            scaleAmount={1.5}
            translateAmount={200}
            strength="strong"
            loading="lazy"
          />
        </div>

        <div className="col-span-4 space-y-4">
          <h1 className="text-2xl font-bold font-oxygen">
            {data?.productTitle}
          </h1>

          <div className="flex items-center justify-start gap-2 font-oxygen">
            <p className="text-gray-600 line-through">
              {formatCurrency(
                selectedVariant?.price ?? data?.variants[0].price,
                "USD"
              )}
            </p>
            <p className="font-bold text-red-600">
              {formatCurrency(
                selectedVariant?.discountedPrice ??
                  data?.variants[0].discountedPrice,
                "USD"
              )}
            </p>
          </div>

          <div className="w-full">
            <p className="text-gray-600">SELECT</p>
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

          <div className="flex items-center gap-3 justify-between w-full">
            <QuantityInput
              value={cartQuantity}
              onChange={(val) => setCartQuantity(val)}
            />
            <Button
              onClick={handleAddToCart}
              disabled={!selectedVariant}
              className="w-full text-white uppercase"
              size="small"
              fullWidth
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
        <h2 className="text-xl font-bold">Product Information</h2>
        <p className="text-gray-700 font-oxygen">{data?.description}</p>
      </div>

      {data && (
        <div className="w-full flex flex-col gap-4">
          <ProductCarousel products={productsData?.data} />
          <ProductSpecs data={data} selectedVariantId={selectedVariantId} />
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
