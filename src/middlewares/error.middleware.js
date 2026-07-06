const logger = require('../config/logger');

const errorMiddleware = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  const errorPayload = err.errors || {};

  logger.error(message, {
    statusCode,
    path: req.path,
    method: req.method,
    stack: err.stack,
    errors: errorPayload
  });

  return res.status(statusCode).json({
    success: false,
    message,
    error: errorPayload
  });
};

module.exports = errorMiddleware;
