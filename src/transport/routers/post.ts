import { Router } from "express";
import { IdParamsSchema } from "../dto/common.js";
import { createPostSchema, postsQuerySchema } from "../dto/post/requests.js";
import type { PostHandler } from "../handlers/post/post.types.js";
import { validate } from "../middlewares/validate.js";

export function createPostRouter(handler: PostHandler) {
  const router = Router();

  router.get("/", validate({ query: postsQuerySchema }), handler.getAllPosts);
  router.get("/:id", validate({ params: IdParamsSchema }), handler.getPostById);
  router.post("/", validate({ body: createPostSchema }), handler.createPost);

  return router;
}