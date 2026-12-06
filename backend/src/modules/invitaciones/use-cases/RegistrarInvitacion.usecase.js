import crypto from 'node:crypto';
import { parseInvitacionInput } from '../dtos/RegistrarInvitacionInput.dto.js';
import { saveInvitacionRecord, saveConsentAudit } from '../adapters/invitacion.repository.js';

// Pendiente: conectar con el equipo que gestiona las invitaciones de WhatsApp.
export async function registrarInvitacion(payload, metadata = {}) {
  const input = parseInvitacionInput(payload);
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  await saveInvitacionRecord({ id, celular: input.celular, correo: input.correo, estado: 'pendiente', createdAt });
  await saveConsentAudit({
    id,
    ip: metadata.ip || '0.0.0.0',
    policyVersion: 'aviso-privacidad-invitacion-borrador',
    aceptoPrivacidad: input.aceptoPrivacidad,
    createdAt
  });

  return {
    id,
    createdAt,
    message: 'Recibimos tu solicitud. Te enviaremos la invitación por WhatsApp al número que registraste.'
  };
}
