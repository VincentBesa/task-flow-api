import { Router } from 'express';
import * as userController from '../controllers/userController.js';
import { authenticate } from '../middlewares/authenticate.js';
import { validate } from '../middlewares/validate.js';
import { asyncHandler } from '../middlewares/errorHandler.js';
import { updateProfileSchema, changePasswordSchema } from '../validations/authValidation.js';

const router = Router();

router.use(authenticate);

router.get('/profile', asyncHandler(userController.getProfile));
router.patch('/profile', validate(updateProfileSchema), asyncHandler(userController.updateProfile));
router.patch('/password', validate(changePasswordSchema), asyncHandler(userController.changePassword));

export default router;
