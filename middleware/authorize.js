const authorizeRoles = (...allowedRoles) => {
  return async (req, res, next) => {
    try {
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({ message: 'Access denied' });
      }

      // You can use await here if needed
      // e.g. await logRoleCheck(req.user.role);

      next();
    } catch (error) {
      console.error('Error in authorizeRoles:', error);
      return res.status(500).json({ message: 'Server error during role check' });
    }
  };
};

module.exports = authorizeRoles;