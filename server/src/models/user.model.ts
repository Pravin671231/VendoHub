import mongoose, { Schema, Document, Model } from 'mongoose';

export type UserRole = 'buyer' | 'seller' | 'admin';

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  roles: UserRole[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// E.164 international format: optional '+' followed by 7 to 15 digits
const PHONE_REGEX = /^\+?[1-9]\d{6,14}$/;

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [EMAIL_REGEX, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [
        PHONE_REGEX,
        'Please provide a valid phone number in international format (e.g., +919876543210)',
      ],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required'],
      select: false,
    },
    roles: {
      type: [String],
      required: [true, 'At least one role is required'],
      enum: {
        values: ['buyer', 'seller', 'admin'],
        message: '{VALUE} is not a valid role',
      },
      default: ['buyer'],
      validate: {
        validator: (v: string[]) => Array.isArray(v) && v.length > 0,
        message: 'User must have at least one role',
      },
    },
    isActive: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>('User', userSchema);
