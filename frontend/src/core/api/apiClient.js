const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function fetchPortalData() {
  const res = await fetch(`${API_BASE}/portal`);
  if (!res.ok) throw new Error('No se pudo cargar la información del portal.');
  const json = await res.json();
  return json.data;
}

export async function submitContacto(payload) {
  const res = await fetch(`${API_BASE}/contacto`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'No se pudo enviar tu mensaje.');
  return json.data;
}

export async function submitInvitacion(payload) {
  const res = await fetch(`${API_BASE}/invitaciones`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || 'No se pudo enviar tu solicitud.');
  return json.data;
}
