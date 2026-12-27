"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyToken = exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const getJwtSecret = () => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET environment variable is not defined');
    }
    return secret;
};
const generateToken = (payload, expiresIn = '7d') => {
    return jsonwebtoken_1.default.sign(payload, getJwtSecret(), { expiresIn });
};
exports.generateToken = generateToken;
const verifyToken = (token) => {
    const decoded = jsonwebtoken_1.default.verify(token, getJwtSecret());
    if (typeof decoded !== 'object' ||
        decoded === null ||
        typeof decoded.userId !== 'string' ||
        !Array.isArray(decoded.roles)) {
        throw new Error('Invalid token payload');
    }
    return {
        userId: decoded.userId,
        roles: decoded.roles,
    };
};
exports.verifyToken = verifyToken;
