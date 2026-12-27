import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/sendResponse.js";
import * as authService from "./auth.service.js";
import type { LoginInput, RegisterInput } from "./auth.types.js";

const AUTH_COOKIE_NAME = "token";
const AUTH_COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

const extractToken = (req: Request): string => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }

  const cookies = req.cookies as Record<string, unknown> | undefined;
  if (cookies && typeof cookies[AUTH_COOKIE_NAME] === "string") {
    return cookies[AUTH_COOKIE_NAME];
  }

  return "";
};

export const registerHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const payload = req.body as RegisterInput;
    const user = await authService.registerUserService(payload);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "User registered successfully.",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const loginHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const payload = req.body as LoginInput;
    const result = await authService.loginUserService(payload);

    res.cookie(AUTH_COOKIE_NAME, result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: AUTH_COOKIE_MAX_AGE_MS,
    });

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Login successful.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const logoutHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = extractToken(req);
    await authService.logoutUserService(token);

    res.clearCookie(AUTH_COOKIE_NAME, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Logged out successfully.",
    });
  } catch (error) {
    next(error);
  }
};

export const getMeHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = extractToken(req);
    const user = await authService.getCurrentUserService(token);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Current user fetched successfully.",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const authController = {
  register: registerHandler,
  login: loginHandler,
  logout: logoutHandler,
  getMe: getMeHandler,
};
