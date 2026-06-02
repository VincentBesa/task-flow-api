import request from 'supertest';
import app from '../../src/config/app.js';
import { resetDatabase, closeDatabase } from '../helpers/db.js';

describe('Tasks API', () => {
  let authToken;
  let taskId;

  beforeAll(async () => {
    await resetDatabase();

    const registerRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Task User',
        email: 'tasks@example.com',
        password: 'Password123!',
      });

    authToken = registerRes.body.data.token;
  });

  afterAll(async () => {
    await closeDatabase();
  });

  const auth = () => ({ Authorization: `Bearer ${authToken}` });

  describe('POST /api/tasks', () => {
    it('creates a task', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set(auth())
        .send({
          title: 'Implement login page',
          description: 'Build the Vue login view with validation',
          priority: 'high',
          status: 'todo',
          due_date: '2024-12-31',
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Implement login page');
      expect(res.body.data.priority).toBe('high');
      expect(res.body.data.user_id).toBeDefined();
      taskId = res.body.data.id;
    });

    it('returns 401 without auth', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({ title: 'No auth task' });

      expect(res.status).toBe(401);
    });
  });

  describe('GET /api/tasks', () => {
    it('lists tasks for authenticated user', async () => {
      const res = await request(app)
        .get('/api/tasks')
        .set(auth());

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('GET /api/tasks/:id', () => {
    it('returns a single task', async () => {
      const res = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set(auth());

      expect(res.status).toBe(200);
      expect(res.body.data.id).toBe(taskId);
    });
  });

  describe('PATCH /api/tasks/:id', () => {
    it('updates task fields', async () => {
      const res = await request(app)
        .patch(`/api/tasks/${taskId}`)
        .set(auth())
        .send({ title: 'Updated title', priority: 'low' });

      expect(res.status).toBe(200);
      expect(res.body.data.title).toBe('Updated title');
      expect(res.body.data.priority).toBe('low');
    });
  });

  describe('PATCH /api/tasks/:id/status', () => {
    it('updates task status', async () => {
      const res = await request(app)
        .patch(`/api/tasks/${taskId}/status`)
        .set(auth())
        .send({ status: 'done' });

      expect(res.status).toBe(200);
      expect(res.body.data.status).toBe('done');
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('deletes a task', async () => {
      const createRes = await request(app)
        .post('/api/tasks')
        .set(auth())
        .send({ title: 'Task to delete' });

      const { id } = createRes.body.data;

      const deleteRes = await request(app)
        .delete(`/api/tasks/${id}`)
        .set(auth());

      expect(deleteRes.status).toBe(200);

      const getRes = await request(app)
        .get(`/api/tasks/${id}`)
        .set(auth());

      expect(getRes.status).toBe(404);
    });
  });
});
