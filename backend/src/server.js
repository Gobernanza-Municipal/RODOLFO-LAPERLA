import { app } from './app.js';
import { env } from './core/config/env.js';

app.listen(env.port, () => {
  console.log('🏛️  Portal Rodolfo Adrianzén — La Perla (Callao)');
  console.log('✍️  Autor Oficial: Ricardo Alonso Rodriguez Malaver (DNI: 74909613)');
  console.log(`🚀 API ejecutándose en http://localhost:${env.port}`);
});
