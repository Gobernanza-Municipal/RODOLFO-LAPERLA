import { box, cyl, tree3D, lamp3D, car3D, bench3D } from './map.3dgeo.js';
import { buildEstadio, buildVial } from './map.3durban.js';

function buildFeria(id, lat, lng) {
  const ang = -4;
  const f = [
    box(id, lat, lng, 0, 0, 100, 72, 0, 1.2, '#FEF3C7', ang),
    box(id, lat, lng, 0, 24, 44, 14, 1.2, 8.5, '#04213C', ang),
    box(id, lat, lng, 0, 24, 46, 16, 8.5, 10.0, '#F5B800', ang),
    box(id, lat, lng, 0, 27, 32, 2, 10.0, 16.5, '#14B8C4', ang),
    ...[-28, -14, 0, 14, 28].flatMap((sx) => [box(id, lat, lng, sx, -4, 11, 10, 1.2, 4.5, '#FFFFFF', ang), box(id, lat, lng, sx, -4, 12, 11, 4.5, 6.0, ['#F5B800', '#EF4444', '#22C55E', '#38BDF8', '#A855F7'][Math.abs(sx / 14) % 5], ang)])
  ];
  [[-32, -20], [32, -20], [-32, 20], [32, 20]].forEach(([tx, ty]) => f.push(...tree3D(id, lat, lng, tx, ty, 1.2, ang, 0.9)));
  return f;
}

function buildMirador(id, lat, lng) {
  const ang = -14;
  const f = [
    box(id, lat, lng, 0, 0, 96, 56, 0, 2.0, '#CBD5E1', ang),
    box(id, lat, lng, 0, -22, 108, 12, 0, 2.4, '#0D5E8C', ang),
    box(id, lat, lng, -16, 4, 46, 26, 2.0, 10.5, '#04213C', ang),
    box(id, lat, lng, -16, 4, 48, 28, 10.5, 12.2, '#F5B800', ang),
    box(id, lat, lng, -16, 4, 36, 20, 12.2, 19.5, '#073358', ang),
    box(id, lat, lng, -16, 4, 38, 22, 19.5, 21.0, '#14B8C4', ang),
    box(id, lat, lng, -16, 4, 24, 14, 21.0, 26.5, '#F8FAFC', ang),
    box(id, lat, lng, 26, 4, 28, 22, 2.0, 4.2, '#475569', ang),
    box(id, lat, lng, 20, 4, 6, 18, 4.2, 7.2, '#F5B800', ang),
    box(id, lat, lng, 32, 4, 6, 18, 4.2, 6.8, '#14B8C4', ang)
  ];
  [-36, 0, 36].forEach((x) => {
    f.push(...lamp3D(id, lat, lng, x, -16, 2.0, ang, 1));
    f.push(...tree3D(id, lat, lng, x, 20, 2.0, ang, 0.95));
  });
  return f;
}

function buildVeterinaria(id, lat, lng) {
  const ang = 8;
  const f = [
    box(id, lat, lng, 0, 0, 68, 48, 0, 1.5, '#E2E8F0', ang),
    box(id, lat, lng, 0, 2, 42, 28, 1.5, 11.5, '#FFFFFF', ang),
    box(id, lat, lng, 0, 2, 44, 30, 11.5, 13.0, '#14B8C4', ang),
    box(id, lat, lng, 0, -14, 18, 8, 1.5, 6.5, '#04213C', ang),
    box(id, lat, lng, 0, -14, 20, 9, 6.5, 7.8, '#F5B800', ang),
    ...car3D(id, lat, lng, 24, -14, 1.5, ang, '#14B8C4'),
    ...lamp3D(id, lat, lng, -24, -18, 1.5, ang, 1),
    ...tree3D(id, lat, lng, -26, 16, 1.5, ang, 0.9),
    ...tree3D(id, lat, lng, 26, 16, 1.5, ang, 0.9)
  ];
  return f;
}

function buildPalacio(id, lat, lng) {
  const ang = 6;
  const f = [
    box(id, lat, lng, 0, 0, 84, 60, 0, 1.8, '#E2E8F0', ang),
    box(id, lat, lng, 0, 8, 56, 26, 1.8, 18.0, '#F8FAFC', ang),
    box(id, lat, lng, 0, 8, 58, 28, 18.0, 20.2, '#04213C', ang),
    box(id, lat, lng, 0, -6, 26, 6, 1.8, 13.0, '#F5B800', ang),
    cyl(id, lat, lng, 0, -18, 5.2, 1.8, 4.2, '#0D5E8C', ang, 12),
    cyl(id, lat, lng, 0, -18, 0.4, 4.2, 22.0, '#E2E8F0', ang, 8)
  ];
  [-24, -12, 12, 24].forEach((x) => {
    f.push(cyl(id, lat, lng, x, -6, 1.0, 1.8, 13.0, '#CBD5E1', ang, 8));
  });
  [-28, 28].forEach((x) => {
    f.push(...bench3D(id, lat, lng, x, -18, 1.8, ang));
    f.push(...tree3D(id, lat, lng, x, -24, 1.8, ang, 1.0));
    f.push(...lamp3D(id, lat, lng, x * 0.7, -20, 1.8, ang, 1));
  });
  return f;
}

function buildParque(id, lat, lng) {
  const ang = -6;
  const f = [
    box(id, lat, lng, 0, 0, 92, 68, 0, 1.4, '#22C55E', ang),
    box(id, lat, lng, 0, 0, 74, 8, 1.4, 2.0, '#F8FAFC', ang),
    box(id, lat, lng, 0, 0, 8, 54, 1.4, 2.0, '#F8FAFC', ang),
    cyl(id, lat, lng, 0, 0, 11.5, 1.4, 2.4, '#FAF7F2', ang, 14),
    cyl(id, lat, lng, 0, 0, 8.5, 8.5, 10.2, '#F5B800', ang, 12)
  ];
  [[-6, -6], [6, -6], [-6, 6], [6, 6]].forEach(([px, py]) => {
    f.push(cyl(id, lat, lng, px, py, 0.55, 2.4, 8.6, '#04213C', ang, 6));
  });
  [[-30, -20], [30, -20], [-30, 20], [30, 20], [0, -24], [0, 24]].forEach(([tx, ty]) => f.push(...tree3D(id, lat, lng, tx, ty, 1.4, ang, 1.05, '#F5B800')));
  [[-18, -8], [18, 8]].forEach(([bx, by]) => { f.push(...bench3D(id, lat, lng, bx, by, 2.0, ang), ...lamp3D(id, lat, lng, -bx, by, 2.0, ang, 1)); });
  return f;
}

function buildSerenazgo(id, lat, lng) {
  const ang = 10;
  return [
    box(id, lat, lng, 0, 0, 72, 52, 0, 1.5, '#334155', ang),
    box(id, lat, lng, -8, 6, 36, 24, 1.5, 14.0, '#04213C', ang),
    box(id, lat, lng, -8, 6, 38, 26, 14.0, 15.6, '#EF4444', ang),
    box(id, lat, lng, 16, 10, 12, 12, 1.5, 24.0, '#0D5E8C', ang),
    cyl(id, lat, lng, 16, 10, 0.5, 24.0, 32.0, '#F5B800', ang, 8),
    ...car3D(id, lat, lng, -16, -15, 1.5, ang, '#F5B800'),
    ...car3D(id, lat, lng, 4, -15, 1.5, ang, '#FFFFFF'),
    ...car3D(id, lat, lng, 22, -15, 1.5, ang, '#0D5E8C'),
    ...lamp3D(id, lat, lng, -28, -18, 1.5, ang, 1),
    ...lamp3D(id, lat, lng, 28, -18, 1.5, ang, 1)
  ];
}

function buildCultura(id, lat, lng) {
  const ang = -10;
  return [
    box(id, lat, lng, 0, 0, 82, 54, 0, 1.6, '#FAF7F2', ang),
    box(id, lat, lng, 0, 12, 34, 18, 1.6, 5.2, '#04213C', ang),
    box(id, lat, lng, 0, 12, 36, 20, 11.5, 13.0, '#A855F7', ang),
    box(id, lat, lng, -15, 4, 1.0, 1.0, 5.2, 11.5, '#F5B800', ang),
    box(id, lat, lng, 15, 4, 1.0, 1.0, 5.2, 11.5, '#F5B800', ang),
    ...[-24, -8, 8, 24].flatMap((sx) => [box(id, lat, lng, sx, -12, 10, 9, 1.6, 5.2, '#FFFFFF', ang), box(id, lat, lng, sx, -12, 11, 10, 5.2, 6.8, sx % 16 === 0 ? '#F5B800' : '#14B8C4', ang)]),
    ...tree3D(id, lat, lng, -32, 14, 1.6, ang, 0.95), ...tree3D(id, lat, lng, 32, 14, 1.6, ang, 0.95),
    ...lamp3D(id, lat, lng, -30, -20, 1.6, ang, 1), ...lamp3D(id, lat, lng, 30, -20, 1.6, ang, 1)
  ];
}

function buildMunicipalidad(id, lat, lng) { return buildPalacio(id, lat, lng); }

const BUILDERS = {
  mirador: buildMirador, veterinaria: buildVeterinaria, palacio: buildPalacio,
  municipalidad: buildMunicipalidad, parque: buildParque, serenazgo: buildSerenazgo,
  cultura: buildCultura, estadio: buildEstadio, vial: buildVial, feria: buildFeria
};

const ID_MAP = {
  '1': buildMirador, '2': buildVeterinaria, '3': buildPalacio, '4': buildParque, '5': buildSerenazgo, '6': buildCultura,
  'mirador-la-perla': buildMirador, 'veterinaria-municipal': buildVeterinaria, 'parque-batifora-vias': buildParque, 'la-perla-del-sabor': buildFeria,
  costanera: buildMirador, 'perla-baja': buildVeterinaria, 'benjamin-doig': buildParque, 'perla-alta': buildSerenazgo
};

function resolveBuilder(m) {
  if (m.tipo3d && BUILDERS[m.tipo3d]) return BUILDERS[m.tipo3d];
  const key = String(m.id ?? '').toLowerCase();
  if (ID_MAP[key]) return ID_MAP[key];
  const label = String(m.name || m.label || '').toLowerCase();
  if (label.includes('mirador') || label.includes('costanera')) return buildMirador;
  if (label.includes('veterinaria') || label.includes('animal')) return buildVeterinaria;
  if (label.includes('palacio') || label.includes('municipal')) return buildMunicipalidad;
  if (label.includes('parque') || label.includes('batifora') || label.includes('verde')) return buildParque;
  if (label.includes('serenazgo') || label.includes('seguridad')) return buildSerenazgo;
  if (label.includes('feria') || label.includes('festival') || label.includes('sabor')) return buildFeria;
  if (label.includes('estadio') || label.includes('deport')) return buildEstadio;
  if (label.includes('vial') || label.includes('pista') || label.includes('avenida')) return buildVial;
  return buildCultura;
}

export function buildObras3DGeoJSON(markers = []) {
  const features = [];
  markers.forEach((m) => {
    const coords = Array.isArray(m.coords) ? m.coords : [m.lat, m.lng];
    const [lat, lng] = coords;
    if (typeof lat !== 'number' || typeof lng !== 'number') return;
    features.push(...resolveBuilder(m)(m.id, lat, lng));
  });
  return { type: 'FeatureCollection', features };
}
