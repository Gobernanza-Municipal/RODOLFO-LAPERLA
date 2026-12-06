import { registrarInvitacion } from './use-cases/RegistrarInvitacion.usecase.js';

export async function postInvitacion(req, res) {
  try {
    const result = await registrarInvitacion(req.body, { ip: req.ip });
    res.status(201).json({ ok: true, data: result });
  } catch (err) {
    const msg = err?.issues?.[0]?.message || err?.message || 'Datos inválidos.';
    res.status(400).json({ ok: false, error: msg });
  }
}
