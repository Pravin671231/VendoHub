"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emptyAuthRequestSchema = exports.loginSchema = exports.registerSchema = exports.loginBodySchema = exports.registerBodySchema = void 0;
const zod_1 = require("zod");
const PHONE_REGEX = /^\+?[1-9]\d{6,14}$/;
exports.registerBodySchema = zod_1.z
    .object({
    name: zod_1.z
        .string({ error: 'Name is required' })
        .trim()
        .min(1, 'Name cannot be empty'),
    email: zod_1.z
        .string({ error: 'Email is required' })
        .trim()
        .toLowerCase()
        .email('Please provide a valid email address'),
    password: zod_1.z
        .string({ error: 'Password is required' })
        .min(8, 'Password must be at least 8 characters long'),
    phone: zod_1.z
        .string({ error: 'Phone number is required' })
        .trim()
        .regex(PHONE_REGEX, 'Please provide a valid phone number in international format (e.g., +919876543210)'),
})
    .strict();
exports.loginBodySchema = zod_1.z
    .object({
    email: zod_1.z
        .string({ error: 'Email is required' })
        .trim()
        .toLowerCase()
        .email('Please provide a valid email address'),
    password: zod_1.z
        .string({ error: 'Password is required' })
        .min(1, 'Password is required'),
})
    .strict();
exports.registerSchema = {
    body: exports.registerBodySchema,
};
exports.loginSchema = {
    body: exports.loginBodySchema,
};
exports.emptyAuthRequestSchema = {};
