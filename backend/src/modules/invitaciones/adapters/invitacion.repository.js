import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { appendJsonStore } from '../../../core/storage/atomicJsonStore.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../../../../data');
const INVITACIONES_FILE = path.join(DATA_DIR, 'invitaciones_whatsapp.json');
const AUDIT_FILE = path.join(DATA_DIR, 'legal_consent_audit.json');

export async function saveInvitacionRecord(record) {
  return appendJsonStore(INVITACIONES_FILE, record);
}

export async function saveConsentAudit(audit) {
  return appendJsonStore(AUDIT_FILE, audit);
}
