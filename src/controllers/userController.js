import * as authService from '../services/authService.js';

export const getProfile = async (req, res) => {
  const data = await authService.getProfile(req.user.id);
  res.status(200).json({ success: true, data });
};

export const updateProfile = async (req, res) => {
  const data = await authService.updateProfile(req.user.id, req.body);
  res.status(200).json({ success: true, data });
};

export const changePassword = async (req, res) => {
  await authService.changePassword(req.user.id, req.body);
  res.status(200).json({ success: true, data: { message: 'Password updated successfully' } });
};
