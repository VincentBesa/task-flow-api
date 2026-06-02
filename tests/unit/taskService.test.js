import * as taskService from '../../src/services/taskService.js';
import * as authService from '../../src/services/authService.js';
import { resetDatabase, closeDatabase } from '../helpers/db.js';
import { AppError } from '../../src/utils/errors.js';

describe('taskService', () => {
  let userId;
  let otherUserId;
  let taskId;

  beforeAll(async () => {
    await resetDatabase();

    const user = await authService.register({
      name: 'Task Owner',
      email: 'owner@example.com',
      password: 'Password123!',
    });
    userId = user.user.id;

    const other = await authService.register({
      name: 'Other User',
      email: 'other@example.com',
      password: 'Password123!',
    });
    otherUserId = other.user.id;

    const task = await taskService.createTask(userId, {
      title: 'Test Task',
      description: 'A test task',
      priority: 'high',
      status: 'todo',
    });
    taskId = task.id;
  });

  afterAll(async () => {
    await closeDatabase();
  });

  describe('createTask', () => {
    it('creates task with correct fields', async () => {
      const task = await taskService.createTask(userId, {
        title: 'Second Task',
        priority: 'low',
      });

      expect(task.title).toBe('Second Task');
      expect(task.user_id).toBe(userId);
      expect(task.status).toBe('todo');
    });
  });

  describe('listTasks', () => {
    it('returns only tasks for the user', async () => {
      await taskService.createTask(otherUserId, { title: 'Other task' });
      const tasks = await taskService.listTasks(userId);

      expect(tasks.every((t) => t.user_id === userId)).toBe(true);
      expect(tasks.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('getTask', () => {
    it('returns task for owner', async () => {
      const task = await taskService.getTask(taskId, userId);
      expect(task.id).toBe(taskId);
    });

    it('throws forbidden for another user', async () => {
      await expect(taskService.getTask(taskId, otherUserId)).rejects.toThrow(AppError);
    });
  });

  describe('updateTaskStatus', () => {
    it('updates status', async () => {
      const task = await taskService.updateTaskStatus(taskId, userId, 'in_progress');
      expect(task.status).toBe('in_progress');
    });
  });

  describe('deleteTask', () => {
    it('deletes task', async () => {
      const task = await taskService.createTask(userId, { title: 'To delete' });
      await taskService.deleteTask(task.id, userId);
      await expect(taskService.getTask(task.id, userId)).rejects.toThrow(AppError);
    });
  });
});
