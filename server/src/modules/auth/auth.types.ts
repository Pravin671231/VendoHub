import type { z } from 'zod';
import type { IUser, UserRole } from '../../models/user.model.js';
import type { ISession } from '../../models/session.model.js';
import type { loginBodySchema, registerBodySchema } from './auth.schema.js';

export type { IUser, ISession, UserRole };

export type RegisterInput = z.infer<typeof registerBodySchema>;
export type LoginInput = z.infer<typeof loginBodySchema>;

export interface SanitizedUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  roles: UserRole[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthTokenPayload {
  userId: string;
  roles: UserRole[];
}

export interface LoginResult {
  token: string;
  user: SanitizedUser;
}

export interface CreateUserRecord {
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  roles: UserRole[];
  isActive: boolean;
}

export interface CreateSessionRecord {
  userId: string;
  token: string;
  expiresAt: Date;
}
