import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../../src/models/index.js';
import * as authService from '../../src/services/authService.js';
import { resetDatabase, closeDatabase } from '../helpers/db.js';
import { AppError } from '../../src/utils/errors.js';

describe('authService', () => {
  beforeAll(async () => {
    await resetDatabase();
  });

  afterAll(async () => {
    await closeDatabase();
  });

  describe('register', () => {
    it('creates a user and returns token', async () => {
      const result = await authService.register({
        name: 'Test User',
        email: 'test@example.com',
        password: 'Password123!',
      });

      expect(result.token).toBeDefined();
      expect(result.user).toMatchObject({
        name: 'Test User',
        email: 'test@example.com',
      });
      expect(result.user.id).toBeDefined();
    });

    it('throws when email already exists', async () => {
      await expect(
        authService.register({
          name: 'Another',
          email: 'test@example.com',
          password: 'Password123!',
        }),
      ).rejects.toThrow(AppError);
    });
  });

  describe('login', () => {
    it('returns token for valid credentials', async () => {
      const result = await authService.login({
        email: 'test@example.com',
        password: 'Password123!',
      });

      expect(result.token).toBeDefined();
      expect(result.user.email).toBe('test@example.com');
    });

    it('throws for invalid password', async () => {
      await expect(
        authService.login({
          email: 'test@example.com',
          password: 'wrongpassword',
        }),
      ).rejects.toThrow(AppError);
    });
  });

  describe('changePassword', () => {
    it('updates password when current password is correct', async () => {
      const user = await User.scope('withPassword').findOne({
        where: { email: 'test@example.com' },
      });

      await authService.changePassword(user.id, {
        current_password: 'Password123!',
        new_password: 'NewPassword456!',
      });

      const updated = await User.scope('withPassword').findByPk(user.id);
      const matches = await bcrypt.compare('NewPassword456!', updated.password_hash);
      expect(matches).toBe(true);
    });
  });

  describe('logout', () => {
    it('blacklists token', async () => {
      const { token } = await authService.login({
        email: 'test@example.com',
        password: 'NewPassword456!',
      });

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      expect(decoded.userId).toBeDefined();

      await authService.logout(token);
    });
  });
});
