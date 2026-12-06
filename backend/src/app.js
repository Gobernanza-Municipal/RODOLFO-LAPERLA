import express from 'express';
import compression from 'compression';
import { securityMiddleware, antiFingerprinting } from './core/middlewares/security.middleware.js';
import { globalRateLimiter } from './core/middlewares/rateLimit.middleware.js';
import { portalRoutes } from './modules/portal/index.js';
import { contactoRoutes } from './modules/contacto/index.js';
import { invitacionesRoutes } from './modules/invitaciones/index.js';

export const app = express();

app.disable('x-powered-by');
app.use(securityMiddleware);
app.use(antiFingerprinting);
app.use(globalRateLimiter);
app.use(compression({ threshold: 1024 }));
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'rodolfo-laperla-api' });
});

app.use('/api/portal', portalRoutes);
app.use('/api/contacto', contactoRoutes);
app.use('/api/invitaciones', invitacionesRoutes);
