import z from "zod";

export const createPostSchema = z.object({
  title: z.string().trim().min(1).max(200),
  body: z.string().trim().min(1).max(5000),
  categoryId: z.number().int().positive(),
  authorId: z.number().int().positive(),
});

export type CreatePostRequest = z.infer<typeof createPostSchema>;

export const postsQuerySchema = z.object({
  take: z.coerce.number().int().positive().min(1).optional(),
  category: z.coerce.number().int().positive().optional(),
});

export type PostsQuery = z.infer<typeof postsQuerySchema>;