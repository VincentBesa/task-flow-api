import * as taskService from '../services/taskService.js';

export const listTasks = async (req, res) => {
  const data = await taskService.listTasks(req.user.id);
  res.status(200).json({ success: true, data });
};

export const createTask = async (req, res) => {
  const data = await taskService.createTask(req.user.id, req.body);
  res.status(201).json({ success: true, data });
};

export const getTask = async (req, res) => {
  const data = await taskService.getTask(req.params.id, req.user.id);
  res.status(200).json({ success: true, data });
};

export const updateTask = async (req, res) => {
  const data = await taskService.updateTask(req.params.id, req.user.id, req.body);
  res.status(200).json({ success: true, data });
};

export const deleteTask = async (req, res) => {
  await taskService.deleteTask(req.params.id, req.user.id);
  res.status(200).json({ success: true, data: { message: 'Task deleted successfully' } });
};

export const updateTaskStatus = async (req, res) => {
  const data = await taskService.updateTaskStatus(req.params.id, req.user.id, req.body.status);
  res.status(200).json({ success: true, data });
};
