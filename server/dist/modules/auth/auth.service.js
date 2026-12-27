"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.getCurrentUserService = exports.logoutUserService = exports.loginUserService = exports.registerUserService = void 0;
const ApiError_js_1 = __importDefault(require("../../utils/ApiError.js"));
const password_js_1 = require("../../utils/password.js");
const jwt_js_1 = require("../../utils/jwt.js");
const authRepo = __importStar(require("./auth.repo.js"));
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;
const sanitizeUser = (user) => ({
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
    phone: user.phone,
    roles: user.roles,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
});
const registerUserService = async (input) => {
    const existingUser = await authRepo.findUserByEmail(input.email);
    if (existingUser) {
        throw new ApiError_js_1.default(400, 'An account with this email already exists.');
    }
    const passwordHash = await (0, password_js_1.hashPassword)(input.password);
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
exports.registerUserService = registerUserService;
const loginUserService = async (input) => {
    const user = await authRepo.findUserByEmailWithPassword(input.email);
    if (!user) {
        throw new ApiError_js_1.default(401, 'Unauthorized: Invalid email or password.');
    }
    const isPasswordValid = await (0, password_js_1.comparePassword)(input.password, user.passwordHash);
    if (!isPasswordValid) {
        throw new ApiError_js_1.default(401, 'Unauthorized: Invalid email or password.');
    }
    if (!user.isActive) {
        throw new ApiError_js_1.default(403, 'Forbidden: Your account has been deactivated.');
    }
    const token = (0, jwt_js_1.generateToken)({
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
exports.loginUserService = loginUserService;
const logoutUserService = async (token) => {
    if (!token) {
        throw new ApiError_js_1.default(401, 'Unauthorized: Missing authentication token.');
    }
    try {
        (0, jwt_js_1.verifyToken)(token);
    }
    catch {
        throw new ApiError_js_1.default(401, 'Unauthorized: Invalid or expired authentication token.');
    }
    const isRevoked = await authRepo.deleteSessionByToken(token);
    if (!isRevoked) {
        throw new ApiError_js_1.default(401, 'Unauthorized: Session not found or already logged out.');
    }
};
exports.logoutUserService = logoutUserService;
const getCurrentUserService = async (token) => {
    if (!token) {
        throw new ApiError_js_1.default(401, 'Unauthorized: Missing authentication token.');
    }
    let decoded;
    try {
        decoded = (0, jwt_js_1.verifyToken)(token);
    }
    catch {
        throw new ApiError_js_1.default(401, 'Unauthorized: Invalid or expired authentication token.');
    }
    const activeSession = await authRepo.findSessionByToken(token);
    if (!activeSession) {
        throw new ApiError_js_1.default(401, 'Unauthorized: Session has expired or been revoked.');
    }
    const user = await authRepo.findUserById(decoded.userId);
    if (!user) {
        throw new ApiError_js_1.default(404, 'User not found.');
    }
    if (!user.isActive) {
        throw new ApiError_js_1.default(403, 'Forbidden: Your account has been deactivated.');
    }
    return sanitizeUser(user);
};
exports.getCurrentUserService = getCurrentUserService;
exports.authService = {
    register: exports.registerUserService,
    login: exports.loginUserService,
    logout: exports.logoutUserService,
    getMe: exports.getCurrentUserService,
};
