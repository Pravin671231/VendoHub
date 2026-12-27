import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest.js";
import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { requireRole } from "../../middlewares/rabc.js";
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
  authMiddleware,
  requireRole("buyer", "seller", "admin"),
  validateRequest(emptyAuthRequestSchema),
  authController.logout,
);

authRouter.get(
  "/me",
  authMiddleware,
  requireRole("buyer", "seller", "admin"),
  validateRequest(emptyAuthRequestSchema),
  authController.getMe,
);

export default authRouter;
