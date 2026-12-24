"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ApiError_js_1 = __importDefault(require("../utils/ApiError.js"));
const errorHandler = (err, req, res, _next) => {
    void _next;
    let statusCode = 500;
    let message = "Internal Server Error";
    let errors = undefined;
    // 1. Custom ApiError
    if (err instanceof ApiError_js_1.default) {
        statusCode = err.statusCode;
        message = err.message;
        errors = err.errors;
    }
    // 2. Mongoose Invalid ObjectId Error
    else if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID format";
    }
    // 3. Mongoose Duplicate Key Error
    else if ("code" in err && err.code === 11000) {
        statusCode = 409;
        const field = Object.keys(err.keyValue || {})[0] || "Field";
        message = `${field} already exists`;
    }
    // 4. Mongoose Validation Error
    else if (err.name === "ValidationError") {
        statusCode = 400;
        message = err.message;
    }
    else if (err instanceof Error) {
        message = err.message || message;
    }
    if (statusCode >= 500) {
        console.error(`🔥 [SERVER ERROR] [${req.method}] ${req.path} ->`, err.stack);
    }
    else if (process.env.NODE_ENV === "development") {
        console.warn(`⚠️ [${statusCode}] [${req.method}] ${req.path} -> ${message}`);
    }
    res.status(statusCode).json({
        success: false,
        message,
        ...(errors && { errors }),
        ...(process.env.NODE_ENV === "development" &&
            statusCode >= 500 && { stack: err.stack }),
    });
};
exports.default = errorHandler;
