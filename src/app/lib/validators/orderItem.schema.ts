import { z } from "zod";

export const createOrderItemSchema = z.object({
  orderId: z.string(),
  variantId: z.string(),
  quantity: z.number().int(),
  price: z.number().int(),
  discountedPrice: z.number().int().optional(),
  customization: z.any().optional(),
});

export const updateOrderItemSchema = createOrderItemSchema.partial();
