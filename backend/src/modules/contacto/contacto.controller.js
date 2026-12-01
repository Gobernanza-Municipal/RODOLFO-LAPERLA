import { registrarContacto } from './use-cases/RegistrarContacto.usecase.js';

export async function postContacto(req, res) {
  try {
    const result = await registrarContacto(req.body, { ip: req.ip });
    res.status(201).json({ ok: true, data: result });
  } catch (err) {
    const msg = err?.issues?.[0]?.message || err?.message || 'Datos inválidos.';
    res.status(400).json({ ok: false, error: msg });
  }
}
