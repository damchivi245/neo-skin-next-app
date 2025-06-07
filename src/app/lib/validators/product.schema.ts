import { z } from "zod";

export const createProductSchema = z.object({
  productId: z.string(),
  productTitle: z.string(),
  description: z.string().optional(),
  productTypeId: z.string().optional(),
  brandId: z.string().optional(),
  vendor: z.string().optional(),
  handle: z.string(),
  model3d: z.string().optional(),
  imageUrl: z.string().optional().or(z.literal("")),

  variants: z.array(
    z.object({
      variantId: z.string(),
      VariantTitle: z.string(),
      sku: z.string(),
      imageUrl: z.string().optional().or(z.literal("")),
      grams: z.number(),
      price: z.number(),
      discountedPrice: z.number(),
      isCustom: z.boolean(),
      requiresShipping: z.boolean(),
      taxable: z.boolean(),
    })
  ),
});

export const updateProductSchema = createProductSchema.partial();
