import { contactoInputSchema, sanitizeText } from '@rodolfo-laperla/shared';

export function parseContactoInput(payload) {
  const parsed = contactoInputSchema.parse(payload);
  return {
    nombre: sanitizeText(parsed.nombre),
    telefono: sanitizeText(parsed.telefono),
    zona: sanitizeText(parsed.zona),
    mensaje: sanitizeText(parsed.mensaje),
    aceptoTerminos: parsed.aceptoTerminos,
    aceptoPrivacidad: parsed.aceptoPrivacidad
  };
}
