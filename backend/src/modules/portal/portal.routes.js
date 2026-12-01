import { Router } from 'express';
import { getPortal } from './portal.controller.js';

export const portalRoutes = Router();
portalRoutes.get('/', getPortal);
