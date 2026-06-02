import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { AppError, ERROR_CODES } from '../utils/errors.js';
import { addToBlacklist } from '../utils/tokenBlacklist.js';

const SALT_ROUNDS = 10;

const formatUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
});

const generateToken = (userId) => jwt.sign(
  { userId },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || '24h' },
);

export const register = async ({ name, email, password }) => {
  const existing = await User.scope('withPassword').findOne({ where: { email } });

  if (existing) {
    throw new AppError(ERROR_CODES.CONFLICT, 'Email already registered', 400);
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const user = await User.scope('withPassword').create({
    name,
    email,
    password_hash: passwordHash,
  });

  const token = generateToken(user.id);

  return {
    token,
    user: formatUser(user),
  };
};

export const login = async ({ email, password }) => {
  const user = await User.scope('withPassword').findOne({ where: { email } });

  if (!user) {
    throw new AppError(ERROR_CODES.UNAUTHORIZED, 'Invalid email or password', 401);
  }

  const isValid = await bcrypt.compare(password, user.password_hash);

  if (!isValid) {
    throw new AppError(ERROR_CODES.UNAUTHORIZED, 'Invalid email or password', 401);
  }

  const token = generateToken(user.id);

  return {
    token,
    user: formatUser(user),
  };
};

export const logout = async (token) => {
  addToBlacklist(token);
};

export const getCurrentUser = async (userId) => {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new AppError(ERROR_CODES.NOT_FOUND, 'User not found', 404);
  }

  return formatUser(user);
};

export const getProfile = async (userId) => {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new AppError(ERROR_CODES.NOT_FOUND, 'User not found', 404);
  }

  return formatUser(user);
};

export const updateProfile = async (userId, updates) => {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new AppError(ERROR_CODES.NOT_FOUND, 'User not found', 404);
  }

  if (updates.email && updates.email !== user.email) {
    const existing = await User.findOne({ where: { email: updates.email } });
    if (existing) {
      throw new AppError(ERROR_CODES.CONFLICT, 'Email already in use', 400);
    }
  }

  await user.update(updates);

  return formatUser(user);
};

export const changePassword = async (
  userId,
  { current_password: currentPassword, new_password: newPassword },
) => {
  const user = await User.scope('withPassword').findByPk(userId);

  if (!user) {
    throw new AppError(ERROR_CODES.NOT_FOUND, 'User not found', 404);
  }

  const isValid = await bcrypt.compare(currentPassword, user.password_hash);

  if (!isValid) {
    throw new AppError(ERROR_CODES.UNAUTHORIZED, 'Current password is incorrect', 401);
  }

  const passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
  await user.update({ password_hash: passwordHash });
};
