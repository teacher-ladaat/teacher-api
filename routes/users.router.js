import { Router } from 'express';
import { joiValidator } from '../middlewares/joi-validator.middleware.js';
import { registerValidationSchema } from '../models/user.model.js';
import { register, getAllUsers } from '../controllers/users.controller.js';

const router = Router();

router.post('/register', joiValidator(registerValidationSchema), register);

router.get('/', getAllUsers);

export default router;
