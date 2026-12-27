"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const jwt_js_1 = require("../utils/jwt.js");
const session_model_js_1 = require("../models/session.model.js");
const user_model_js_1 = require("../models/user.model.js");
const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
        res.status(401).json({ message: "Unauthorized" });
        return;
    }
    const token = authHeader.slice(7).trim();
    try {
        const { userId } = (0, jwt_js_1.verifyToken)(token);
        const session = await session_model_js_1.Session.findOne({
            token,
            expiresAt: { $gt: new Date() },
        });
        if (!session) {
            res.status(401).json({ message: "Session expired or invalid" });
            return;
        }
        const user = await user_model_js_1.User.findById(userId);
        if (!user || !user.isActive) {
            res.status(401).json({ message: "User not found or inactive" });
            return;
        }
        req.user = {
            id: user._id.toString(),
            _id: user._id,
            email: user.email,
            name: user.name,
            roles: user.roles,
            isActive: user.isActive,
            sessionId: session._id.toString(),
            token,
        };
        next();
    }
    catch {
        res.status(401).json({ message: "Invalid or expired token" });
    }
};
exports.authMiddleware = authMiddleware;
