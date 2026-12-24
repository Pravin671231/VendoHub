import { pinoHttp } from 'pino-http';
import logger from '../utils/logger.js';

const isDevelopment = process.env.NODE_ENV !== 'production';

const httpLogger = pinoHttp({
  logger,
  // Strip verbose req/res objects in development
  serializers: isDevelopment
    ? {
        req: () => undefined,
        res: () => undefined,
      }
    : undefined,
  customLogLevel: (_req, res, err) => {
    if (res.statusCode >= 500 || err) return 'error';
    if (res.statusCode >= 400) return 'warn';
    return 'info';
  },
  customSuccessMessage: (req, res, responseTime) => {
    return `${req.method} ${req.url} ${res.statusCode} - ${responseTime}ms`;
  },
  customErrorMessage: (req, res, err) => {
    return `${req.method} ${req.url} ${res.statusCode} - ${err.message}`;
  },
});

export default httpLogger;
