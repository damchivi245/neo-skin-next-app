import { z } from "zod";

export const createProductTypeSchema = z.object({
  ProductTypeTitle: z.string(),
  description: z.string().optional(),
  imageUrl: z.string().url().optional(),
});

export const updateProductTypeSchema = createProductTypeSchema.partial();
