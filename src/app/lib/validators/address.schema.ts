import { z } from "zod";

export const createAddressSchema = z.object({
  fullName: z.string(),
  phone: z.string(),
  street: z.string(),
  city: z.string(),
  state: z.string().optional(),
  country: z.string(),
  postalCode: z.string().optional(),
  userId: z.string().uuid().optional(),
});

export const updateAddressSchema = createAddressSchema.partial();
