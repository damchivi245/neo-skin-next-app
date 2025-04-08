import { z } from "zod";

export const createOrderSchema = z.object({
  userId: z.string().optional(),
  totalAmount: z.number().int(),
  totalDiscount: z.number().int(),
  status: z
    .enum(["pending", "paid", "shipped", "completed", "cancelled"])
    .optional(),
  currency: z.string().default("USD"),
  shippingInfo: z.string().optional(),
  addressId: z.string().optional(),
});

export const updateOrderSchema = createOrderSchema.partial();
