import type { Request, Response, NextFunction, RequestHandler } from 'express';
import type { UserRole } from '../models/user.model.js';

export const requireRole = (...allowedRoles: UserRole[]): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const hasRole = req.user.roles.some((role) => allowedRoles.includes(role));
    if (!hasRole) {
      res.status(403).json({ message: 'Forbidden' });
      return;
    }

    next();
  };
};
