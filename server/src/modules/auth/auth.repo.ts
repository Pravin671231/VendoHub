import { User, type IUser } from '../../models/user.model.js';
import { Session, type ISession } from '../../models/session.model.js';
import type { CreateSessionRecord, CreateUserRecord } from './auth.types.js';

export const findUserByEmail = async (email: string): Promise<IUser | null> => {
  return User.findOne({ email: email.toLowerCase() }).exec();
};

export const findUserByEmailWithPassword = async (
  email: string
): Promise<IUser | null> => {
  return User.findOne({ email: email.toLowerCase() })
    .select('+passwordHash')
    .exec();
};

export const findUserById = async (userId: string): Promise<IUser | null> => {
  return User.findById(userId).exec();
};

export const createUser = async (data: CreateUserRecord): Promise<IUser> => {
  return User.create(data);
};

export const createSession = async (
  data: CreateSessionRecord
): Promise<ISession> => {
  return Session.create(data);
};

export const findSessionByToken = async (
  token: string
): Promise<ISession | null> => {
  return Session.findOne({ token }).exec();
};

export const deleteSessionByToken = async (token: string): Promise<boolean> => {
  const deleted = await Session.findOneAndDelete({ token }).exec();
  return deleted !== null;
};

export const authRepo = {
  findUserByEmail,
  findUserByEmailWithPassword,
  findUserById,
  createUser,
  createSession,
  findSessionByToken,
  deleteSessionByToken,
};
