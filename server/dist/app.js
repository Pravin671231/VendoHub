"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const corsMiddleware_1 = __importDefault(require("./middlewares/corsMiddleware"));
const notFoundHandler_1 = __importDefault(require("./middlewares/notFoundHandler"));
const errorHandler_1 = __importDefault(require("./middlewares/errorHandler"));
const mainRoutes_1 = __importDefault(require("./routes/mainRoutes"));
const loggerMiddleware_1 = __importDefault(require("./middlewares/loggerMiddleware"));
const app = (0, express_1.default)();
// Middlewares
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use(loggerMiddleware_1.default);
app.use(corsMiddleware_1.default);
// routes
app.use("/api/v1", mainRoutes_1.default);
// Error Handling
app.use(notFoundHandler_1.default);
app.use(errorHandler_1.default);
exports.default = app;
