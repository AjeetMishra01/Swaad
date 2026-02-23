/**
 * asyncHandler
 * Wraps async route handlers so errors are forwarded to the global error middleware
 * instead of causing unhandled promise rejections.
 *
 * Usage:
 *   router.get('/route', asyncHandler(async (req, res) => { ... }));
 */
const asyncHandler = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

module.exports = asyncHandler;
