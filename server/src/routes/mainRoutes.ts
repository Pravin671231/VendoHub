import { Router, type Request, type Response } from "express";
import sendResponse from "../utils/sendResponse";
import authRouter from "../modules/auth/auth.routes";

const mainRouter: Router = Router();

// Health Check Route (/api/v1/health)
mainRouter.get("/health", (_req: Request, res: Response) => {
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Health check passed",
    data: {
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
});

mainRouter.use("/auth", authRouter);

export default mainRouter;
