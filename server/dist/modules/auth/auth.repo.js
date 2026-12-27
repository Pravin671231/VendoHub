"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRepo = exports.deleteSessionByToken = exports.findSessionByToken = exports.createSession = exports.createUser = exports.findUserById = exports.findUserByEmailWithPassword = exports.findUserByEmail = void 0;
const user_model_js_1 = require("../../models/user.model.js");
const session_model_js_1 = require("../../models/session.model.js");
const findUserByEmail = async (email) => {
    return user_model_js_1.User.findOne({ email: email.toLowerCase() }).exec();
};
exports.findUserByEmail = findUserByEmail;
const findUserByEmailWithPassword = async (email) => {
    return user_model_js_1.User.findOne({ email: email.toLowerCase() })
        .select('+passwordHash')
        .exec();
};
exports.findUserByEmailWithPassword = findUserByEmailWithPassword;
const findUserById = async (userId) => {
    return user_model_js_1.User.findById(userId).exec();
};
exports.findUserById = findUserById;
const createUser = async (data) => {
    return user_model_js_1.User.create(data);
};
exports.createUser = createUser;
const createSession = async (data) => {
    return session_model_js_1.Session.create(data);
};
exports.createSession = createSession;
const findSessionByToken = async (token) => {
    return session_model_js_1.Session.findOne({ token }).exec();
};
exports.findSessionByToken = findSessionByToken;
const deleteSessionByToken = async (token) => {
    const deleted = await session_model_js_1.Session.findOneAndDelete({ token }).exec();
    return deleted !== null;
};
exports.deleteSessionByToken = deleteSessionByToken;
exports.authRepo = {
    findUserByEmail: exports.findUserByEmail,
    findUserByEmailWithPassword: exports.findUserByEmailWithPassword,
    findUserById: exports.findUserById,
    createUser: exports.createUser,
    createSession: exports.createSession,
    findSessionByToken: exports.findSessionByToken,
    deleteSessionByToken: exports.deleteSessionByToken,
};
