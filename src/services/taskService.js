import { Task } from '../models/index.js';
import { AppError, ERROR_CODES } from '../utils/errors.js';

const formatTask = (task) => {
  const json = task.toJSON();
  if (json.due_date) {
    json.due_date = new Date(`${json.due_date}T00:00:00.000Z`).toISOString();
  }
  return json;
};

const findUserTask = async (taskId, userId) => {
  const task = await Task.findOne({
    where: { id: taskId, user_id: userId },
  });

  if (!task) {
    const exists = await Task.findByPk(taskId);
    if (exists && exists.user_id !== userId) {
      throw new AppError(ERROR_CODES.FORBIDDEN, 'You do not have access to this task', 403);
    }
    throw new AppError(ERROR_CODES.NOT_FOUND, 'Task not found', 404);
  }

  return task;
};

export const listTasks = async (userId) => {
  const tasks = await Task.findAll({
    where: { user_id: userId },
    order: [['created_at', 'DESC']],
  });

  return tasks.map(formatTask);
};

export const createTask = async (userId, data) => {
  const task = await Task.create({
    user_id: userId,
    title: data.title,
    description: data.description || null,
    status: data.status || 'todo',
    priority: data.priority || 'medium',
    due_date: data.due_date || null,
  });

  return formatTask(task);
};

export const getTask = async (taskId, userId) => {
  const task = await findUserTask(taskId, userId);
  return formatTask(task);
};

export const updateTask = async (taskId, userId, data) => {
  const task = await findUserTask(taskId, userId);
  await task.update(data);
  return formatTask(task);
};

export const deleteTask = async (taskId, userId) => {
  const task = await findUserTask(taskId, userId);
  await task.destroy();
};

export const updateTaskStatus = async (taskId, userId, status) => {
  const task = await findUserTask(taskId, userId);
  await task.update({ status });
  return formatTask(task);
};
