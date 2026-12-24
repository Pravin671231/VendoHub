import { type Response } from 'express';

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponseOptions<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T | null;
  meta?: PaginationMeta;
}

const sendResponse = <T>(res: Response, options: ApiResponseOptions<T>): void => {
  const { statusCode, success=true, message, data = null, meta } = options;

  res.status(statusCode).json({
    success,
    message,
    data,
    ...(meta && { meta }),
  });
};

export default sendResponse;
