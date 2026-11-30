import type { Request, Response } from "express";
import type { LoginRequest, RegisterRequest } from "../../dto/auth/requests.js";

export interface UserHandler {
  register: (
    req: Request<Record<string, never>, unknown, RegisterRequest>,
    res: Response,
  ) => Promise<void>;
  login: (
    req: Request<Record<string, never>, unknown, LoginRequest>,
    res: Response,
  ) => Promise<void>;
  refresh: (req: Request, res: Response) => Promise<void>;
  me: (req: Request, res: Response) => Promise<void>;
  logout: (req: Request, res: Response) => Promise<void>;
}