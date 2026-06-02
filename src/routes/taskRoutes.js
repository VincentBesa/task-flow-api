import { Router } from 'express';
import * as taskController from '../controllers/taskController.js';
import { authenticate } from '../middlewares/authenticate.js';
import { validate } from '../middlewares/validate.js';
import { asyncHandler } from '../middlewares/errorHandler.js';
import {
  createTaskSchema,
  updateTaskSchema,
  updateTaskStatusSchema,
} from '../validations/taskValidation.js';

const router = Router();

router.use(authenticate);

router.get('/', asyncHandler(taskController.listTasks));
router.post('/', validate(createTaskSchema), asyncHandler(taskController.createTask));
router.get('/:id', asyncHandler(taskController.getTask));
router.patch('/:id', validate(updateTaskSchema), asyncHandler(taskController.updateTask));
router.delete('/:id', asyncHandler(taskController.deleteTask));
router.patch('/:id/status', validate(updateTaskStatusSchema), asyncHandler(taskController.updateTaskStatus));

export default router;
