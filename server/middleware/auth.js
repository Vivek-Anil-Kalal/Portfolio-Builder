const { UNAUTHORIZED } = require('../config/constants/httpStatus');
const { INVALID_CREDENTIALS } = require('../config/constants/errorMessages');
const User = require('../modules/auth/auth.model');

const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(UNAUTHORIZED).json({ message: INVALID_CREDENTIALS });

  try {
    const decoded = User.verifyAuthToken(token);
    req.user = decoded; // Attach decoded payload (e.g., { id: userId })
    next();
  } catch (err) {
    return res.status(UNAUTHORIZED).json({ message: INVALID_CREDENTIALS });
  }
};

module.exports = authMiddleware;