import type { Request, Response, NextFunction } from "express";
import type { Types } from "mongoose";
import { verifyToken } from "../utils/jwt.js";
import { Session } from "../models/session.model.js";
import { User, type UserRole } from "../models/user.model.js";

export interface AuthenticatedUser {
  id: string;
  _id: Types.ObjectId;
  email: string;
  name: string;
  roles: UserRole[];
  isActive: boolean;
  sessionId: string;
  token: string;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const token = authHeader.slice(7).trim();

  try {
    const { userId } = verifyToken(token);

    const session = await Session.findOne({
      token,
      expiresAt: { $gt: new Date() },
    });
    if (!session) {
      res.status(401).json({ message: "Session expired or invalid" });
      return;
    }

    const user = await User.findById(userId);
    if (!user || !user.isActive) {
      res.status(401).json({ message: "User not found or inactive" });
      return;
    }

    req.user = {
      id: user._id.toString(),
      _id: user._id,
      email: user.email,
      name: user.name,
      roles: user.roles,
      isActive: user.isActive,
      sessionId: session._id.toString(),
      token,
    };

    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
