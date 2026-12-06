import { Router } from 'express';
import { contactRateLimiter } from '../../core/middlewares/rateLimit.middleware.js';
import { postInvitacion } from './invitaciones.controller.js';

export const invitacionesRoutes = Router();
invitacionesRoutes.post('/', contactRateLimiter, postInvitacion);
