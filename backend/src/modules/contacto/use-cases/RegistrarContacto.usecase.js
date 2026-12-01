import crypto from 'node:crypto';
import { parseContactoInput } from '../dtos/RegistrarContactoInput.dto.js';
import { saveContactoRecord, saveConsentAudit } from '../adapters/contacto.repository.js';

export async function registrarContacto(payload, metadata = {}) {
  const input = parseContactoInput(payload);
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  await saveContactoRecord({
    id,
    nombre: input.nombre,
    telefono: input.telefono,
    zona: input.zona,
    mensaje: input.mensaje,
    createdAt
  });

  await saveConsentAudit({
    id,
    ip: metadata.ip || '0.0.0.0',
    policyVersion: 'Ley-29733-v1.0',
    aceptoTerminos: input.aceptoTerminos,
    aceptoPrivacidad: input.aceptoPrivacidad,
    createdAt
  });

  return { id, createdAt, message: 'Mensaje vecinal registrado correctamente.' };
}
