import { z } from "zod";

export const createVariantSchema = z.object({
  variantId: z.string(),
  VariantTitle: z.string().optional(),
  isCustom: z.boolean(),
  sku: z.string().optional(),
  price: z.number().int(),
  discountedPrice: z.number().int().optional(),
  grams: z.number().int().optional(),
  requiresShipping: z.boolean(),
  taxable: z.boolean(),
  imageUrl: z.string().optional().or(z.literal("")),
  productId: z.string(),
});

export const updateVariantSchema = createVariantSchema.partial();
