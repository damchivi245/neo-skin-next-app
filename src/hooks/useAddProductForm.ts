import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export const productSchema = z.object({
  id: z.string().optional(),
  productId: z.string().optional(),
  productTitle: z.string().min(1, "Tên sản phẩm không được để trống"),
  description: z.string().optional(),
  brandId: z.string().optional(),
  productTypeId: z.string().optional(),
  dimensions: z.string().optional(),
  handle: z.string().optional(),
  model3d: z.string().optional(),
  vendor: z.string().optional(),
  imageUrl: z.string().optional(),
  brand: z.object({
    id: z.string(),
    BrandsTitle: z.string(),
    description: z.string().optional(),
    imageUrl: z.string().optional(),
  }),
  productType: z.object({
    id: z.string(),
    ProductTypeTitle: z.string(),
    description: z.string().optional(),
    imageUrl: z.string().optional(),
  }),
  Colors: z.array(z.any()).optional(),
  variants: z.array(
    z.object({
      id: z.string().optional(),
      variantId: z.string().optional(),
      VariantTitle: z.string().optional(),
      sku: z.string().optional(),
      price: z.union([z.string(), z.number()]).optional(),
      isCustom: z.boolean(),
      discountedPrice: z.union([z.string(), z.number()]).optional(),
      grams: z.number().optional(),
      requiresShipping: z.boolean(),
      taxable: z.boolean(),
      imageUrl: z.string().optional(),
      productId: z.string().optional(),
    })
  ),
});
export type ProductFormValues = z.infer<typeof productSchema>;

export const variantSchema = z.object({
  id: z.string().optional(),
  variantId: z.string().optional(),
  VariantTitle: z.string().optional(),
  sku: z.string().optional(),
  price: z.union([z.string(), z.number()]).optional(),
  isCustom: z.boolean(),
  discountedPrice: z.union([z.string(), z.number()]).optional(),
  grams: z.number().optional(),
  requiresShipping: z.boolean(),
  taxable: z.boolean(),
  imageUrl: z.string().optional(),
  productId: z.string().optional(),
});
export type VariantFormValues = z.infer<typeof variantSchema>;

export const useAddProductForm = () =>
  useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: getEmptyProduct(),
    mode: "onChange",
  });

export const getEmptyProduct = (): ProductFormValues => ({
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

export const getEmptyVariant = (): VariantFormValues => ({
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
});
