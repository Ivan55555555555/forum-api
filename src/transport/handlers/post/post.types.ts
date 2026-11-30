import type { Request, Response } from "express";
import type { CreatePostRequest } from "../../dto/post/requests.js";

export interface PostHandler {
  getAllPosts: (req: Request, res: Response) => Promise<void>;
  getPostById: (req: Request, res: Response) => Promise<void>;
  createPost: (
    req: Request<Record<string, never>, unknown, CreatePostRequest>,
    res: Response,
  ) => Promise<void>;
}