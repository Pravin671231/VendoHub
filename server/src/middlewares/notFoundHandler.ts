import { type Request, type Response, type NextFunction } from 'express';
import ApiError from '../utils/ApiError.js';

const notFoundHandler = (req: Request, _res: Response, next: NextFunction): void => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

export default notFoundHandler;
