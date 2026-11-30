import { type RequestHandler, Router } from "express";
import { loginSchema, registerSchema } from "../dto/auth/requests.js";
import type { UserHandler } from "../handlers/user/user.types.js";
import { validate } from "../middlewares/validate.js";

export function createUserRouter(userHandler: UserHandler,requireAuth: RequestHandler,
) {
  const router = Router();

  router.post("/register", validate({ body: registerSchema }), userHandler.register);
  router.post("/login", validate({ body: loginSchema }), userHandler.login);
  router.post("/refresh", userHandler.refresh);
  router.get("/me", requireAuth, userHandler.me);
  router.post("/logout", userHandler.logout);

  return router;
}