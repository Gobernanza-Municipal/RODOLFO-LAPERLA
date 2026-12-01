import { Router } from 'express';
import { contactRateLimiter } from '../../core/middlewares/rateLimit.middleware.js';
import { postContacto } from './contacto.controller.js';

export const contactoRoutes = Router();
contactoRoutes.post('/', contactRateLimiter, postContacto);
