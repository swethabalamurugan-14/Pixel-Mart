/**
 * requireRole — restrict route to specific roles
 * Usage: router.get('/admin-only', protect, requireRole('admin'), handler)
 * @param  {...string} roles
 */
const requireRole = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({
      message: `Access denied — requires one of: ${roles.join(', ')}. Your role: ${req.user.role}`,
    })
  }
  next()
}

module.exports = { requireRole }
