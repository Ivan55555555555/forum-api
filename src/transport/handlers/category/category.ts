import type { CategoryHandler } from "./category.types.js";

export function createCategoryHandler(service: any): CategoryHandler {
  return {
    async getAllCategories(_req, res) {
      try {
        const categories = await service.getCategories();
        res.status(200).json(categories);
      } catch {
        res.status(500).json({ message: "Internal server error" });
      }
    },

    async createCategory(req, res) {
      try {
        const { name } = req.body;
        const category = await service.createNewCategory(name);

        if (!category) {
          res.status(409).json({ message: "Category already exists" });
          return;
        }

        res.status(201).json(category);
      } catch {
        res.status(500).json({ message: "Internal server error" });
      }
    },
  };
}