"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const sendResponse_1 = __importDefault(require("../utils/sendResponse"));
const auth_routes_1 = __importDefault(require("../modules/auth/auth.routes"));
const mainRouter = (0, express_1.Router)();
// Health Check Route (/api/v1/health)
mainRouter.get("/health", (_req, res) => {
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Health check passed",
        data: {
            uptime: process.uptime(),
            timestamp: new Date().toISOString(),
        },
    });
});
mainRouter.use("/auth", auth_routes_1.default);
exports.default = mainRouter;
