import ApiError from '../../utils/ApiError.js';
import { hashPassword, comparePassword } from '../../utils/password.js';
import { generateToken, verifyToken } from '../../utils/jwt.js';
import * as authRepo from './auth.repo.js';
import type {
  IUser,
  LoginInput,
  LoginResult,
  RegisterInput,
  SanitizedUser,
} from './auth.types.js';

const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

const sanitizeUser = (user: IUser): SanitizedUser => ({
  _id: user._id.toString(),
  name: user.name,
  email: user.email,
  phone: user.phone,
  roles: user.roles,
  isActive: user.isActive,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

export const registerUserService = async (
  input: RegisterInput
): Promise<SanitizedUser> => {
  const existingUser = await authRepo.findUserByEmail(input.email);
  if (existingUser) {
    throw new ApiError(400, 'An account with this email already exists.');
  }

  const passwordHash = await hashPassword(input.password);

  const createdUser = await authRepo.createUser({
    name: input.name,
    email: input.email.toLowerCase(),
    phone: input.phone,
    passwordHash,
    roles: ['buyer'],
    isActive: true,
  });

  return sanitizeUser(createdUser);
};

export const loginUserService = async (
  input: LoginInput
): Promise<LoginResult> => {
  const user = await authRepo.findUserByEmailWithPassword(input.email);
  if (!user) {
    throw new ApiError(401, 'Unauthorized: Invalid email or password.');
  }

  const isPasswordValid = await comparePassword(
    input.password,
    user.passwordHash
  );
  if (!isPasswordValid) {
    throw new ApiError(401, 'Unauthorized: Invalid email or password.');
  }

  if (!user.isActive) {
    throw new ApiError(
      403,
      'Forbidden: Your account has been deactivated.'
    );
  }

  const token = generateToken({
    userId: user._id.toString(),
    roles: user.roles,
  });

  await authRepo.createSession({
    userId: user._id.toString(),
    token,
    expiresAt: new Date(Date.now() + SESSION_DURATION_MS),
  });

  return {
    token,
    user: sanitizeUser(user),
  };
};

export const logoutUserService = async (token: string): Promise<void> => {
  if (!token) {
    throw new ApiError(401, 'Unauthorized: Missing authentication token.');
  }

  try {
    verifyToken(token);
  } catch {
    throw new ApiError(
      401,
      'Unauthorized: Invalid or expired authentication token.'
    );
  }

  const isRevoked = await authRepo.deleteSessionByToken(token);
  if (!isRevoked) {
    throw new ApiError(
      401,
      'Unauthorized: Session not found or already logged out.'
    );
  }
};

export const getCurrentUserService = async (
  token: string
): Promise<SanitizedUser> => {
  if (!token) {
    throw new ApiError(401, 'Unauthorized: Missing authentication token.');
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new ApiError(
      401,
      'Unauthorized: Invalid or expired authentication token.'
    );
  }

  const activeSession = await authRepo.findSessionByToken(token);
  if (!activeSession) {
    throw new ApiError(
      401,
      'Unauthorized: Session has expired or been revoked.'
    );
  }

  const user = await authRepo.findUserById(decoded.userId);
  if (!user) {
    throw new ApiError(404, 'User not found.');
  }

  if (!user.isActive) {
    throw new ApiError(
      403,
      'Forbidden: Your account has been deactivated.'
    );
  }

  return sanitizeUser(user);
};

export const authService = {
  register: registerUserService,
  login: loginUserService,
  logout: logoutUserService,
  getMe: getCurrentUserService,
};
