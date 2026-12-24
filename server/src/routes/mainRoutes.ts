import { Router, type Request, type Response } from "express";
import sendResponse from "../utils/sendResponse";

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

export default mainRouter;
