import { Router } from 'express';
import { authRoutes } from './auth.routes';
import { notesRoutes } from './notes.routes';

export const routes = Router();

routes.use('/auth', authRoutes);
routes.use('/notes', notesRoutes);
