import { z } from "zod";

export const createAddressSchema = z.object({
  fullName: z.string().min(3, "Required"),
  phone: z.string().regex(/^\d{10,12}$/, "Invalid phone number"),
  street: z.string().min(1, "Required"),
  city: z.string().min(1, "Required"),
  state: z.string().min(1, "Required"),
  country: z.string().min(1, "Required"),
  postalCode: z.string().min(5, "Required"),
  // userId: z.string().uuid(),
});

export const updateAddressSchema = createAddressSchema.partial();
