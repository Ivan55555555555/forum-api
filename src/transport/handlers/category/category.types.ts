import type { Request, Response } from "express";
import type { CreateCategoryRequest } from "../../dto/category/requests.js";

export interface CategoryHandler {
  getAllCategories: (req: Request, res: Response) => Promise<void>;
  createCategory: (
    req: Request<Record<string, never>, unknown, CreateCategoryRequest>,
    res: Response,
  ) => Promise<void>;
}