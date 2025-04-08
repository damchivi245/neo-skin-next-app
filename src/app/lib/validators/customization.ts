import { z } from "zod";

export const customizationSchema = z.object({
  skinType: z.enum(["Matte", "Glossy", "Leather"]),
  color: z.string().min(1),
  design: z.string().optional(),
  customText: z.string().max(100).optional(),
  textPosition: z
    .enum(["top-left", "top-right", "center", "bottom-left", "bottom-right"])
    .optional(),
  textFont: z.string().optional(),
  uploadImageUrl: z.string().url().optional(),
});
