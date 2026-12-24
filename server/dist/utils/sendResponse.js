"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sendResponse = (res, options) => {
    const { statusCode, success = true, message, data = null, meta } = options;
    res.status(statusCode).json({
        success,
        message,
        data,
        ...(meta && { meta }),
    });
};
exports.default = sendResponse;
