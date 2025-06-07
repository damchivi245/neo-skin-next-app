import { z } from "zod";

export const createProductTypeSchema = z.object({
  ProductTypeTitle: z.string(),
  description: z.string().optional(),
  imageUrl: z.string().optional().or(z.literal("")),
});

export const updateProductTypeSchema = createProductTypeSchema.partial();
