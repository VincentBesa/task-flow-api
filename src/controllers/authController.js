import * as authService from '../services/authService.js';

export const register = async (req, res) => {
  const data = await authService.register(req.body);
  res.status(201).json({ success: true, data });
};

export const login = async (req, res) => {
  const data = await authService.login(req.body);
  res.status(200).json({ success: true, data });
};

export const logout = async (req, res) => {
  await authService.logout(req.token);
  res.status(200).json({ success: true, data: { message: 'Logged out successfully' } });
};

export const me = async (req, res) => {
  const data = await authService.getCurrentUser(req.user.id);
  res.status(200).json({ success: true, data });
};
