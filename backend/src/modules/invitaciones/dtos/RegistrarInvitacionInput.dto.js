import { invitacionInputSchema, sanitizeText } from '@rodolfo-laperla/shared';

export function parseInvitacionInput(payload) {
  const parsed = invitacionInputSchema.parse(payload);
  return {
    celular: sanitizeText(parsed.celular),
    correo: sanitizeText(parsed.correo || ''),
    aceptoPrivacidad: parsed.aceptoPrivacidad
  };
}
