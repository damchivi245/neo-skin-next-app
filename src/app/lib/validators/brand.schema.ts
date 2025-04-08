import { z } from "zod";

export const createBrandSchema = z.object({
  BrandsTitle: z.string(),
  description: z.string().optional(),
  imageUrl: z.string().url().optional(),
});

export const updateBrandSchema = createBrandSchema.partial();
