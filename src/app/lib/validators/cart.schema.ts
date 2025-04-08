import { z } from "zod";

export const createCartSchema = z.object({
  userId: z.string().uuid().optional(),
  currency: z.string().default("USD"),
  totalPrice: z.number().int(),
  totalDiscount: z.number().int(),
  itemCount: z.number().int(),
  checkoutAmount: z.number().int(),
  requiresShipping: z.boolean(),
});

export const updateCartSchema = createCartSchema.partial();
