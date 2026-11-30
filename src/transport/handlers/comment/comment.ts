import type { Request, Response } from "express";
import type { CommentService } from "../../../services/comment/comment.types.js";
import type { CommentHandler } from "./comment.types.js";

export function createCommentHandler(service: CommentService): CommentHandler {
  return {
    async getByPost(req: Request, res: Response) {
      const postId = Number(req.params.commentId);

      try {
        const comments = await service.getPostComments(postId);
        res.status(200).json(comments);
      } catch (error) {
        if (error instanceof Error && error.message === "POST NOT FOUND") {
          res.status(404).json({ message: "POST NOT FOUND" });
          return;
        }
        res.status(500).json({ message: "INTERNAL SERVER ERROR" });
      }
    },

    async create(req: Request, res: Response) {
      const postId = Number(req.params.commentId);
      const authorId = res.locals.userId;

      if (typeof authorId !== "number") {
        res.status(401).json({ message: "NOT AUTHORIZED" });
        return;
      }

      try {
        const { content } = req.body;
        const created = await service.createComment({
          content,
          postId,
          authorId,
        });
        res.status(201).json(created);
      } catch (error) {
        if (error instanceof Error && error.message === "POST NOT FOUND") {
          res.status(404).json({ message: "POST NOT FOUND" });
          return;
        }
        res.status(500).json({ message: "INTERNAL SERVER ERROR" });
      }
    },

    async delete(req: Request, res: Response) {
      const commentId = Number(req.params.commentId);
      const userId = res.locals.userId;

      if (typeof userId !== "number") {
        res.status(401).json({ message: "NOT AUTHORIZED" });
        return;
      }

      try {
        await service.deleteComment(commentId, userId);
        res.status(204).send();
      } catch (error) {
        if (error instanceof Error) {
          if (error.message === "COMMENT NOT FOUND") {
            res.status(404).json({ message: "COMMENT NOT FOUND" });
            return;
          }
          if (error.message === "FORBIDDEN") {
            res.status(403).json({ message: "FORBIDDEN" });
            return;
          }
        }
        res.status(500).json({ message: "INTERNAL SERVER ERROR" });
      }
    },
  };
}