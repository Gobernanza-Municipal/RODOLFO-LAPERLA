import { getPortalData } from './use-cases/GetPortalData.usecase.js';

export function getPortal(_req, res) {
  const data = getPortalData();
  res.json({ ok: true, data });
}
