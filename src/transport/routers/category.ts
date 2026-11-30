import { Router } from "express";
import { createCategorySchema } from "../dto/category/requests.js";
import type { CategoryHandler } from "../handlers/category/category.types.js";
import { validate } from "../middlewares/validate.js";

export function createCategoryRouter(handler: CategoryHandler) {
  const router = Router();

  router.get("/", handler.getAllCategories);
  router.post(
    "/",
    validate({ body: createCategorySchema }),
    handler.createCategory,
  );

  return router;
}