import { type RequestHandler, Router } from "express";
import { CommentIdParamsSchema } from "../dto/comment/requests.js";
import type { CommentHandler } from "../handlers/comment/comment.types.js";
import { validate } from "../middlewares/validate.js";

export function createCommentsRouter(
  handler: CommentHandler,
  requireAuth: RequestHandler,
) {
  const router = Router();
  router.delete(
    "/:commentId",
    requireAuth,
    validate({ params: CommentIdParamsSchema }),
    handler.delete,
  );
  return router;
}