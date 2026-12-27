import jwt, { type SignOptions } from 'jsonwebtoken';
import type { UserRole } from '../models/user.model.js';

export interface JwtTokenPayload {
  userId: string;
  roles: UserRole[];
}

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is not defined');
  }
  return secret;
};

export const generateToken = (
  payload: JwtTokenPayload,
  expiresIn: SignOptions['expiresIn'] = '7d'
): string => {
  return jwt.sign(payload, getJwtSecret(), { expiresIn });
};

export const verifyToken = (token: string): JwtTokenPayload => {
  const decoded = jwt.verify(token, getJwtSecret());

  if (
    typeof decoded !== 'object' ||
    decoded === null ||
    typeof decoded.userId !== 'string' ||
    !Array.isArray(decoded.roles)
  ) {
    throw new Error('Invalid token payload');
  }

  return {
    userId: decoded.userId,
    roles: decoded.roles as UserRole[],
  };
};
