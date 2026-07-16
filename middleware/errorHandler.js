/**
 * Error-handling middleware (must have 4 parameters: err, req, res, next)
 * Catches errors passed via next(err) from any route or middleware.
 */
function errorHandler(err, req, res, next) {
  console.error(err.stack || err.message);

  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error",
    path: req.originalUrl,
  });
}

module.exports = errorHandler;
