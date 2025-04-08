import { z } from "zod";

export const createProductSchema = z.object({
  productId: z.number().int().nonnegative(),
  ProductTitle: z.string(),
  description: z.string().optional(),
  productTypeId: z.string().optional(),
  brandId: z.string().optional(),
  vendor: z.string().optional(),
  handle: z.string(),
  model3d: z.string().optional(),
  imageUrl: z.string().url().optional(),
});

export const updateProductSchema = createProductSchema.partial();
