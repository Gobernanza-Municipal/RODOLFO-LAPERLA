import { z } from 'zod';

// Formulario «Sigamos en contacto»: invitación al grupo de WhatsApp.
export const invitacionInputSchema = z.object({
  celular: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ''))
    .pipe(z.string().regex(/^9\d{8}$/, 'Ingresa un celular peruano válido de 9 dígitos que inicie con 9.')),
  correo: z
    .string()
    .trim()
    .max(160)
    .optional()
    .default('')
    .refine((v) => v === '' || z.string().email().safeParse(v).success, 'Ingresa un correo electrónico válido o déjalo vacío.'),
  aceptoPrivacidad: z.literal(true, {
    errorMap: () => ({ message: 'Debes aceptar el aviso de privacidad.' })
  })
});
