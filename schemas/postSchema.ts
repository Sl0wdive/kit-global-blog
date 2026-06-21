import { z } from "zod";

export const postSchema = z.object({
  title: z
    .string()
    .min(3, "Title must contain at least 3 characters"),

  content: z
    .string()
    .min(10, "Content must contain at least 10 characters"),

  category: z
    .string()
    .min(2, "Category is required"),
});

export type PostFormData = z.infer<typeof postSchema>;