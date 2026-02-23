/**
 * authorize
 * Role-based access control middleware.
 * Must be used AFTER the `protect` middleware.
 *
 * Usage: router.post('/route', protect, authorize('maker', 'admin'), handler)
 *
 * @param {...string} roles - Allowed roles
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Role '${req.user.role}' is not authorized to access this route`,
            });
        }
        next();
    };
};

module.exports = { authorize };
