import { box, cyl, tree3D, lamp3D, car3D } from './map.3dgeo.js';

export function buildEstadio(id, lat, lng) {
  const ang = 8;
  const f = [
    box(id, lat, lng, 0, 0, 118, 86, 0, 2.5, '#475569', ang),
    box(id, lat, lng, 0, 0, 96, 62, 2.5, 3.2, '#334155', ang)
  ];
  for (let i = -3; i <= 3; i += 1) {
    f.push(box(id, lat, lng, i * 11, 0, 10.8, 54, 3.2, 4.0, i % 2 === 0 ? '#15803D' : '#22C55E', ang));
  }
  f.push(
    box(id, lat, lng, 0, 0, 1.0, 54, 4.0, 4.4, '#FFFFFF', ang),
    box(id, lat, lng, 0, 33, 88, 7.0, 2.5, 11.5, '#04213C', ang),
    box(id, lat, lng, 0, -33, 88, 7.0, 2.5, 11.5, '#073358', ang),
    box(id, lat, lng, 0, 35, 92, 12, 14.5, 16.5, '#F5B800', ang)
  );
  [[-48, 34], [48, 34], [-48, -34], [48, -34]].forEach(([tx, ty]) => {
    f.push(cyl(id, lat, lng, tx, ty, 1.2, 2.5, 28, '#64748B', ang, 8));
    f.push(box(id, lat, lng, tx, ty, 6.5, 3.2, 27, 30.5, '#FEF08A', ang));
  });
  return f;
}

export function buildVial(id, lat, lng) {
  const ang = 14;
  const f = [
    box(id, lat, lng, 0, 0, 106, 16, 0, 1.8, '#1E293B', ang),
    box(id, lat, lng, 0, 10.5, 106, 4.5, 0, 3.0, '#E2E8F0', ang),
    box(id, lat, lng, 0, -10.5, 106, 4.5, 0, 3.0, '#E2E8F0', ang),
    box(id, lat, lng, 0, 15.5, 106, 5.2, 0, 3.4, '#22C55E', ang),
    box(id, lat, lng, 0, -15.5, 106, 5.2, 0, 3.4, '#22C55E', ang)
  ];
  for (let x = -38; x <= 38; x += 14) f.push(box(id, lat, lng, x, 0, 6.8, 0.9, 1.8, 2.3, '#F8FAFC', ang));
  [-30, 0, 30].forEach((x) => {
    f.push(...lamp3D(id, lat, lng, x, 11, 3.0, ang, 1));
    f.push(...tree3D(id, lat, lng, x, -15.5, 3.4, ang, 0.85));
  });
  f.push(...car3D(id, lat, lng, -18, 3.5, 1.8, ang, '#F5B800'));
  f.push(...car3D(id, lat, lng, 16, -3.5, 1.8, ang + 180, '#0D5E8C'));
  return f;
}
