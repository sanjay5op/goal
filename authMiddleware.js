const AppError = require('../utils/AppError');
const { verifyToken } = require('../utils/tokenUtils');
const { JWT_SECRET } = require('../config/env');

const verifyTokenMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AppError('Unauthorized', 401));
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyToken(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return next(new AppError('Unauthorized', 401));
  }
};

module.exports = { verifyToken: verifyTokenMiddleware };
