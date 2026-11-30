import type { PostService } from "../../../services/post/post.js";
import type { PostHandler } from "./post.types.js";

export function createPostHandler(postService: PostService): PostHandler {
  return {
    async getAllPosts(req, res) {
      try {
        const take =
          req.query.take !== undefined ? Number(req.query.take) : undefined;
        const category =
          req.query.category !== undefined
            ? Number(req.query.category)
            : undefined;

        const posts = await postService.getPosts(category, take);
        res.status(200).json(posts);
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Server error";
        res.status(500).json({ error: message });
      }
    },

    async getPostById(req, res) {
      try {
        const id = Number(req.params.id);
        const post = await postService.getPostById(id);
        res.status(200).json(post);
      } catch (error: unknown) {
        if (error instanceof Error && error.message === "POST_NOT_FOUND") {
          res.status(404).json({ error: "Post не знайдено" });
          return;
        }
        const message =
          error instanceof Error ? error.message : "Server error";
        res.status(500).json({ error: message });
      }
    },

    async createPost(req, res) {
      try {
        const newPost = await postService.createPost(req.body);
        res.status(201).json(newPost);
      } catch (error: unknown) {
        if (error instanceof Error) {
          if (error.message === "RELATION_NOT_FOUND") {
            res
              .status(404)
              .json({ error: "Category або Author не знайдено" });
            return;
          }
          if (error.message === "CONFLICT") {
            res.status(409).json({ error: "Повторна назва" });
            return;
          }
        }
        const message =
          error instanceof Error ? error.message : "Server error";
        res.status(500).json({ error: message });
      }
    },
  };
}