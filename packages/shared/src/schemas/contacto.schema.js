import { z } from 'zod';

export const contactoInputSchema = z.object({
  nombre: z.string().trim().min(3, 'Ingresa tu nombre completo (mínimo 3 caracteres).').max(120),
  telefono: z
    .string()
    .trim()
    .regex(/^9\d{8}$/, 'Ingresa un celular peruano válido de 9 dígitos que inicie con 9.'),
  zona: z.string().trim().min(2, 'Selecciona o indica tu zona de La Perla.').max(80),
  mensaje: z.string().trim().min(10, 'Escribe tu consulta o sugerencia (mínimo 10 caracteres).').max(800),
  aceptoTerminos: z.literal(true, {
    errorMap: () => ({ message: 'Debes aceptar los Términos de Servicio.' })
  }),
  aceptoPrivacidad: z.literal(true, {
    errorMap: () => ({ message: 'Debes aceptar la Política de Privacidad (Ley N° 29733).' })
  })
});
