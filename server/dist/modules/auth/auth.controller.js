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
exports.authController = exports.getMeHandler = exports.logoutHandler = exports.loginHandler = exports.registerHandler = void 0;
const sendResponse_js_1 = __importDefault(require("../../utils/sendResponse.js"));
const authService = __importStar(require("./auth.service.js"));
const AUTH_COOKIE_NAME = "token";
const AUTH_COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const extractToken = (req) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
        return authHeader.slice(7).trim();
    }
    const cookies = req.cookies;
    if (cookies && typeof cookies[AUTH_COOKIE_NAME] === "string") {
        return cookies[AUTH_COOKIE_NAME];
    }
    return "";
};
const registerHandler = async (req, res, next) => {
    try {
        const payload = req.body;
        const user = await authService.registerUserService(payload);
        (0, sendResponse_js_1.default)(res, {
            statusCode: 201,
            success: true,
            message: "User registered successfully.",
            data: user,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.registerHandler = registerHandler;
const loginHandler = async (req, res, next) => {
    try {
        const payload = req.body;
        const result = await authService.loginUserService(payload);
        res.cookie(AUTH_COOKIE_NAME, result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: AUTH_COOKIE_MAX_AGE_MS,
        });
        (0, sendResponse_js_1.default)(res, {
            statusCode: 200,
            success: true,
            message: "Login successful.",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.loginHandler = loginHandler;
const logoutHandler = async (req, res, next) => {
    try {
        const token = extractToken(req);
        await authService.logoutUserService(token);
        res.clearCookie(AUTH_COOKIE_NAME, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
        });
        (0, sendResponse_js_1.default)(res, {
            statusCode: 200,
            success: true,
            message: "Logged out successfully.",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.logoutHandler = logoutHandler;
const getMeHandler = async (req, res, next) => {
    try {
        const token = extractToken(req);
        const user = await authService.getCurrentUserService(token);
        (0, sendResponse_js_1.default)(res, {
            statusCode: 200,
            success: true,
            message: "Current user fetched successfully.",
            data: user,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getMeHandler = getMeHandler;
exports.authController = {
    register: exports.registerHandler,
    login: exports.loginHandler,
    logout: exports.logoutHandler,
    getMe: exports.getMeHandler,
};
