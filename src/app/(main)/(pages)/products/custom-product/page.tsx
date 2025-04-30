"use client";
import { useState } from "react";
import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import { Interactive } from "@/components/Hero/Interactive";
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import { useAddToUserCartMutation } from "@/hooks/useUserCartQuery";
import useCartStore from "@/store/cartStore";

export type ModelType = "iphone" | "macbook";
const backImages = [
  { id: "back-001", name: "Tattoo Girl", imageUrl: "/images/tatoo.jpg" },
  {
    id: "back-002",
    name: "White hair girl",
    imageUrl: "/images/white-hair-girl.jpg",
  },
  { id: "back-003", name: "Demon girl", imageUrl: "/images/demon-girl.jpg" },
  { id: "back-004", name: "Evil girl", imageUrl: "/images/evil-nun.jpg" },
];

const ProductPage = () => {
  const [selectedBack, setSelectedBack] = useState("/images/tatoo.jpg");
  const [selectedModel, setSelectedModel] = useState<ModelType>("iphone");
  const addToCart = useCartStore((state) => state.addToCart);
  const AddToCartMutation = useAddToUserCartMutation();

  const handleAddToCart = useCallback(
    async (variantId: string, quantity: number) => {
      const variant = selectedProduct?.variants.find((v) => v.id === variantId);
      if (!variant) {
        toast.warning("Vui lòng chọn sản phẩm hợp lệ.");
        return;
      }

      const cartItem = {
        id: crypto.randomUUID(),
        cartId: userCart?.id ?? "local",
        variantId,
        variant: { ...variant, product: selectedProduct! },
        quantity,
        totalPrice: (variant.discountedPrice ?? variant.price) * quantity,
        totalDiscount: variant.discountedPrice,
        imageUrl: variant.imageUrl || "",
        customization: {},
      };

      if (userCart?.id) {
        const res = await AddToCartMutation.mutateAsync(cartItem);
        toast.success(res.message);
      } else {
        addToCart(cartItem);
      }

      handleCloseDialog();
    },
    [selectedProduct, userCart, AddToCartMutation, addToCart, handleCloseDialog]
  );

  return (
    <div className="container h-full mx-auto my-6">
      <CustomBreadcrumbs />
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative transition-all duration-300 border shadow-md aspect-square shrink-0 lg:aspect-auto lg:grow rounded-2xl border-emerald-500 hover:shadow-xl">
          <Interactive
            selectedModel={selectedModel}
            backPhoneTextureURL={selectedBack}
          />
        </div>

        <Box
          display={"flex"}
          flexDirection="column"
          gap={3}
          className="p-6 space-y-6 border grow md:w-86 lg:shrink-0 lg:grow-0 border-emerald-500 rounded-xl"
        >
          <FormControl fullWidth>
            <InputLabel id="model-select-label">Chose your type</InputLabel>
            <Select
              labelId="model-select-label"
              value={selectedModel}
              label="Chọn thiết bị"
              onChange={(e: SelectChangeEvent) =>
                setSelectedModel(e.target.value as ModelType)
              }
            >
              <MenuItem value="iphone">📱 iPhone</MenuItem>
              <MenuItem value="macbook">💻 MacBook</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="back-select-label">Chose your style</InputLabel>
            <Select
              labelId="back-select-label"
              value={selectedBack}
              label="Chọn layout"
              onChange={(e) => setSelectedBack(e.target.value)}
            >
              {backImages.map((img) => (
                <MenuItem key={img.id} value={img.imageUrl}>
                  {img.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </div>
    </div>
  );
};

export default ProductPage;
