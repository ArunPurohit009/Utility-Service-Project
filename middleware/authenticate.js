const jwt = require('jsonwebtoken');
require("dotenv").config();

let authenticateUser = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'User Unauthorized' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.verified) {
      return res.status(403).json({ message: 'User not verified' });
    }
    req.user = decoded;
    req.body.userId = req.user.id
    next();
  } catch (err) {
    return res.status(403).json({ message: 'User Authentication Failed' });
  }
}

module.exports = authenticateUser