import helmet from 'helmet';
import cors from 'cors';
import { env } from '../config/env.js';

export const securityMiddleware = [
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  }),
  cors({
    origin: env.corsOrigin,
    methods: ['GET', 'POST']
  })
];

export function antiFingerprinting(_req, res, next) {
  res.removeHeader('X-Powered-By');
  res.removeHeader('Server');
  next();
}
