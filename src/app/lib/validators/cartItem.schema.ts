import { z } from "zod";

export const createCartItemSchema = z.object({
  cartId: z.string(),
  variantId: z.string(),
  quantity: z.number().int(),
  totalPrice: z.number().int(),
  totalDiscount: z.number().int(),
  customization: z.any().optional(),
});

export const updateCartItemSchema = createCartItemSchema.partial();
