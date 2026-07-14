/**
 * middleware/errorHandler.js — Global error handling middleware.
 *
 * Express identifies error handlers by their 4-argument signature (err, req, res, next).
 * This MUST be registered last in app.js, after all routes.
 *
 * Why centralize error handling?
 * - Consistent error response shape across all endpoints.
 * - Prevents leaking stack traces to the client in production.
 * - Single place to integrate error monitoring (Sentry, etc.) later.
 */

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || err.status || 500;

  const response = {
    status: 'error',
    message: err.message || 'Internal Server Error',
  };

  // Only expose stack trace in development
  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }

  console.error(`[Error] ${statusCode} — ${err.message}`);

  res.status(statusCode).json(response);
};

/**
 * 404 Not Found handler.
 * Catches any request that doesn't match registered routes.
 */
export const notFound = (req, res, next) => {
  const error = new Error(`Not Found — ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};
