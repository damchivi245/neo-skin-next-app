import { z } from "zod";

export const createVariantSchema = z.object({
  variantId: z.number().int().nonnegative(),
  VariantTitle: z.string().optional(),
  sku: z.string().optional(),
  price: z.number().int(),
  discountedPrice: z.number().int().optional(),
  grams: z.number().int().optional(),
  requiresShipping: z.boolean(),
  taxable: z.boolean(),
  imageUrl: z.string().url().optional(),
  productId: z.string(),
});

export const updateVariantSchema = createVariantSchema.partial();
