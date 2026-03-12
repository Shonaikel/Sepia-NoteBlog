import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { validateRequest } from '../middlewares/validateRequest';
import { z } from 'zod';

const authRoutes = Router();
const authController = new AuthController();

const loginSchema = z.object({
  body: z.object({
    username: z.string().min(1, 'El username es requerido'),
  }),
});

authRoutes.post('/login', validateRequest(loginSchema), authController.login);

export { authRoutes };

