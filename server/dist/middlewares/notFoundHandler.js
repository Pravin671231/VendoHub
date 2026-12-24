"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ApiError_js_1 = __importDefault(require("../utils/ApiError.js"));
const notFoundHandler = (req, _res, next) => {
    next(new ApiError_js_1.default(404, `Route not found: ${req.originalUrl}`));
};
exports.default = notFoundHandler;
