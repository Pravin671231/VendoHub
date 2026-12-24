"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const pino_http_1 = require("pino-http");
const logger_js_1 = __importDefault(require("../utils/logger.js"));
const isDevelopment = process.env.NODE_ENV !== 'production';
const httpLogger = (0, pino_http_1.pinoHttp)({
    logger: logger_js_1.default,
    // Strip verbose req/res objects in development
    serializers: isDevelopment
        ? {
            req: () => undefined,
            res: () => undefined,
        }
        : undefined,
    customLogLevel: (_req, res, err) => {
        if (res.statusCode >= 500 || err)
            return 'error';
        if (res.statusCode >= 400)
            return 'warn';
        return 'info';
    },
    customSuccessMessage: (req, res, responseTime) => {
        return `${req.method} ${req.url} ${res.statusCode} - ${responseTime}ms`;
    },
    customErrorMessage: (req, res, err) => {
        return `${req.method} ${req.url} ${res.statusCode} - ${err.message}`;
    },
});
exports.default = httpLogger;
