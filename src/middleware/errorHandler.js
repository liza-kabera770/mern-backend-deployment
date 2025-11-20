// src/middleware/errorHandler.js
import logger from '../config/logger.js';

export default function errorHandler(err, req, res, next) {
  const log = logger();
  const status = err.status || 500;

  // Log full error server-side
  log.error({
    message: err.message,
    stack: err.stack,
    route: req.originalUrl,
    status
  });

  // Public safe message
  const isProd = process.env.NODE_ENV === 'production';
  const message = isProd && status === 500 ? 'Internal Server Error' : err.message;

  res.status(status).json({
    error: message
  });
}
