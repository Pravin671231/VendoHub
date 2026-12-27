import { z } from 'zod';
import type { RequestValidationSchemas } from '../../middlewares/validateRequest.js';

const PHONE_REGEX = /^\+?[1-9]\d{6,14}$/;

export const registerBodySchema = z
  .object({
    name: z
      .string({ error: 'Name is required' })
      .trim()
      .min(1, 'Name cannot be empty'),
    email: z
      .string({ error: 'Email is required' })
      .trim()
      .toLowerCase()
      .email('Please provide a valid email address'),
    password: z
      .string({ error: 'Password is required' })
      .min(8, 'Password must be at least 8 characters long'),
    phone: z
      .string({ error: 'Phone number is required' })
      .trim()
      .regex(
        PHONE_REGEX,
        'Please provide a valid phone number in international format (e.g., +919876543210)'
      ),
  })
  .strict();

export const loginBodySchema = z
  .object({
    email: z
      .string({ error: 'Email is required' })
      .trim()
      .toLowerCase()
      .email('Please provide a valid email address'),
    password: z
      .string({ error: 'Password is required' })
      .min(1, 'Password is required'),
  })
  .strict();

export const registerSchema: RequestValidationSchemas = {
  body: registerBodySchema,
};

export const loginSchema: RequestValidationSchemas = {
  body: loginBodySchema,
};

export const emptyAuthRequestSchema: RequestValidationSchemas = {};
