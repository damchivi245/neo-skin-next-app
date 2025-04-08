import { z } from "zod";

export const createPostSchema = z.object({
  PostTitle: z.string(),
  content: z.string(),
  authorId: z.string().uuid(),
});

export const updatePostSchema = createPostSchema.partial();
