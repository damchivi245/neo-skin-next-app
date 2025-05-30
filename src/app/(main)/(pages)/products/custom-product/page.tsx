"use client";
import { useCallback, useState } from "react";
import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import dynamic from "next/dynamic";
import { Card, CardContent, Button, Typography } from "@mui/material";
import {
  useAddToUserCartMutation,
  useUserCartQuery,
} from "@/hooks/useUserCartQuery";
import useCartStore from "@/store/cartStore";
import { toast } from "sonner";
import { Brand, ProductType } from "@/app/types/dataType";
import { formatCurrency } from "@/hooks/formatCurrency";
import { backImages, ModelType } from "@/constant/data";
import { useSessionUser } from "@/context/sessionContext";

// Dynamic import các component
const InteractivePreview = dynamic(
  () => import("@/components/product/InteractivePreview"),
  { ssr: false }
);
const ModelSelector = dynamic(
  () => import("@/components/product/ModelSelector"),
  {
    ssr: false,
  }
);
const BackImageSelector = dynamic(
  () => import("@/components/product/BackImageSelector"),
  { ssr: false }
);

const ProductPage = () => {
  const { data: session } = useSessionUser();
  console.log("Session:", session);
  const { data: userCart } = useUserCartQuery(session?.user.id || "");
  const [selectedBack, setSelectedBack] = useState("/images/tatoo.jpg");
  const [selectedModel, setSelectedModel] = useState<ModelType>("iPhone");
  const addToCart = useCartStore((state) => state.addToCart);
  const AddToCartMutation = useAddToUserCartMutation();

  const handleAddToCart = useCallback(
    async (variantId: string, quantity: number) => {
      const variant = backImages.find((v) => v.id === variantId);
      if (!variant) return toast.warning("Vui lòng chọn sản phẩm hợp lệ.");

      const cartItem = {
        id: crypto.randomUUID(),
        cartId: userCart?.id ?? "local",
        variantId: variantId,
        variant: {
          id: variant.id,
          grams: 0,
          requiresShipping: true,
          taxable: true,
          variantId: variant.id,
          VariantTitle: variant.name,
          sku: "custom-sku",
          price: variant.price,
          isCustom: true,
          discountedPrice: variant.price,
          imageUrl: variant.imageUrl,
          description: "Custom",
          category: "Custom product",
          productId: variant.productId.toString(),
          product: {
            id: variant.productId.toString(),
            handle: `${selectedModel}-${variant.name}`
              .toLowerCase()
              .replace(/\s+/g, "-"),
            productId: variant.productId,
            productTitle: `${selectedModel} ${variant.name}`,
            dimensions: "custom-dimensions",
            productType: selectedModel as unknown as ProductType,
            brand: "Custom" as unknown as Brand,
            Colors: [],
            variants: [],
          },
        },
        quantity,
        totalPrice: variant.price * quantity,
        totalDiscount: variant.price * quantity,
        imageUrl: variant.imageUrl || "/images/no-image.png",
        customization: {
          productTitle: variant.name,
          type: selectedModel,
          image: selectedBack,
          price: variant.price,
        },
      };

      if (userCart?.id) {
        const res = await AddToCartMutation.mutateAsync(cartItem);
        toast.success(res.message);
      } else {
        addToCart(cartItem);
      }
    },
    [userCart, AddToCartMutation, selectedBack, selectedModel, addToCart]
  );

  return (
    <div className="container h-full mx-auto my-6">
      <CustomBreadcrumbs />
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative transition-all duration-300 border rounded-lg shadow-md aspect-square shrink-0 lg:aspect-auto lg:grow border-emerald-500 hover:shadow-xl">
          <InteractivePreview
            selectedModel={selectedModel}
            selectedBack={selectedBack}
          />
        </div>

        <Card
          sx={{ borderRadius: "12px" }}
          className="p-6 border shadow-md border-emerald-500 rounded-xl"
        >
          <CardContent className="flex flex-col gap-6">
            <Typography
              variant="h4"
              className="text-xl font-bold text-emerald-600"
            >
              Customize product
            </Typography>

            <ModelSelector
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
            />
            <BackImageSelector
              selectedBack={selectedBack}
              setSelectedBack={setSelectedBack}
              backImages={backImages}
              formatCurrency={formatCurrency}
            />

            <Button
              variant="contained"
              color="success"
              className="w-full"
              onClick={() => {
                const variant = backImages.find(
                  (v) => v.imageUrl === selectedBack
                );
                if (variant) handleAddToCart(variant.id, 1);
              }}
            >
              Add to cart
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProductPage;
