"use client";
import { useCallback, useState } from "react";
import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import { Interactive } from "@/components/Hero/Interactive";
import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Typography,
} from "@mui/material";
import {
  useAddToUserCartMutation,
  useUserCartQuery,
} from "@/hooks/useUserCartQuery";
import useCartStore from "@/store/cartStore";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import { Brand, ProductType } from "@/app/types/dataType";
import Image from "next/image";
import { formatCurrency } from "@/hooks/formatCurrency";

type BackImage = {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  productId: string;
};

export type ModelType = "iPhone" | "Macbook";
const backImages: BackImage[] = [
  {
    id: "11111111",
    name: "Tattoo Girl",
    imageUrl: "/images/tatoo.jpg",
    price: 120000,
    productId: "896552",
  },
  {
    id: "2222222",
    name: "White hair girl",
    imageUrl: "/images/white-hair-girl.jpg",
    price: 150000,
    productId: "224464",
  },
  {
    id: "33333333",
    name: "Demon girl",
    imageUrl: "/images/demon-girl.jpg",
    price: 135000,
    productId: "58542",
  },
  {
    id: "44444444",
    name: "Evil girl",
    imageUrl: "/images/evil-nun.jpg",
    price: 110000,
    productId: "125825",
  },
];

const ProductPage = () => {
  const { data: session } = useSession();
  const { data: userCart } = useUserCartQuery(session?.user.id || "");
  const [selectedBack, setSelectedBack] = useState("/images/tatoo.jpg");
  const [selectedModel, setSelectedModel] = useState<ModelType>("iPhone");
  const addToCart = useCartStore((state) => state.addToCart);
  const AddToCartMutation = useAddToUserCartMutation();
  console.log("userCart", userCart);
  const handleAddToCart = useCallback(
    async (variantId: string, quantity: number) => {
      const variant = backImages.find((v) => v.id === variantId);
      if (!variant) {
        toast.warning("Vui lòng chọn sản phẩm hợp lệ.");
        return;
      }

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
            dimensions: "default-dimensions",
            productType: selectedModel as unknown as ProductType,
            brand: "Custom" as unknown as Brand,
            Colors: [],
            variants: [],
          },
        },
        quantity,
        totalPrice: variant.price * quantity,
        totalDiscount: variant.price * quantity,
        imageUrl: variant.imageUrl || "",
        customization: {
          productTitle: `${selectedModel} ${variant.name}`,
          type: selectedModel,
          image: selectedBack,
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
          <Interactive
            selectedModel={selectedModel}
            backPhoneTextureURL={selectedBack}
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

            <FormControl fullWidth>
              <InputLabel id="model-select-label">Type</InputLabel>
              <Select
                labelId="model-select-label"
                value={selectedModel}
                label="Chọn thiết bị"
                onChange={(e: SelectChangeEvent) =>
                  setSelectedModel(e.target.value as ModelType)
                }
              >
                <MenuItem value="iPhone">📱 iPhone</MenuItem>
                <MenuItem value="Macbook">💻 MacBook</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel id="back-select-label">Style</InputLabel>
              <Select
                labelId="back-select-label"
                value={selectedBack}
                label="Chọn layout"
                onChange={(e) => setSelectedBack(e.target.value)}
              >
                {backImages.map((img) => (
                  <MenuItem key={img.id} value={img.imageUrl}>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Image
                        width={80}
                        height={80}
                        src={img.imageUrl}
                        alt={img.name}
                        className="object-cover rounded size-18"
                      />
                      <Box>
                        <Typography>{img.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {formatCurrency(img.price)}
                        </Typography>
                      </Box>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Button
              variant="contained"
              color="success"
              className="w-full"
              onClick={() => {
                const variant = backImages.find(
                  (v) => v.imageUrl === selectedBack
                );
                if (variant) {
                  handleAddToCart(variant.id, 1);
                }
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
