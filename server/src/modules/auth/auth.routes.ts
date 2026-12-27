import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { authController } from "./auth.controller.js";
import {
  emptyAuthRequestSchema,
  loginSchema,
  registerSchema,
} from "./auth.schema.js";

const authRouter = Router();

authRouter.post(
  "/register",
  validateRequest(registerSchema),
  authController.register,
);

authRouter.post("/login", validateRequest(loginSchema), authController.login);

authRouter.post(
  "/logout",
  validateRequest(emptyAuthRequestSchema),
  authController.logout,
);

authRouter.get(
  "/me",
  validateRequest(emptyAuthRequestSchema),
  authController.getMe,
);

export default authRouter;
