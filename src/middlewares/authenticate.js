import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { AppError, ERROR_CODES } from '../utils/errors.js';
import { isBlacklisted } from '../utils/tokenBlacklist.js';

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError(ERROR_CODES.UNAUTHORIZED, 'Authentication required', 401);
    }

    const token = authHeader.split(' ')[1];

    if (isBlacklisted(token)) {
      throw new AppError(ERROR_CODES.UNAUTHORIZED, 'Token has been revoked', 401);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findByPk(decoded.userId);

    if (!user) {
      throw new AppError(ERROR_CODES.UNAUTHORIZED, 'Invalid token', 401);
    }

    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }
    return next(new AppError(ERROR_CODES.UNAUTHORIZED, 'Invalid or expired token', 401));
  }
};
