import z from "zod";

export const CommentIdParamsSchema = z.object({
  commentId: z.coerce.number().int().positive(),
});

export type CommentIdParams = z.infer<typeof CommentIdParamsSchema>;

export const createCommentSchema = z.object({
  content: z.string().trim().min(1).max(500),
});

export type CreateCommentRequest = z.infer<typeof createCommentSchema>;