// Primitivas geométricas y mobiliario urbano 3D (GeoJSON fill-extrusion) en metros locales.

function toLngLat(lat, lng, dx, dy, angleDeg) {
  const mLat = 1 / 111320;
  const mLng = 1 / (111320 * Math.cos((lat * Math.PI) / 180));
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const rx = dx * cos - dy * sin;
  const ry = dx * sin + dy * cos;
  return [lng + rx * mLng, lat + ry * mLat];
}

export function box(obraId, lat, lng, dx, dy, w, h, base, height, color, angle = 0) {
  const hw = w / 2;
  const hh = h / 2;
  const pts = [
    [dx - hw, dy - hh], [dx + hw, dy - hh],
    [dx + hw, dy + hh], [dx - hw, dy + hh], [dx - hw, dy - hh]
  ].map(([x, y]) => toLngLat(lat, lng, x, y, angle));
  return {
    type: 'Feature',
    properties: { obraId, base, height, color },
    geometry: { type: 'Polygon', coordinates: [pts] }
  };
}

export function cyl(obraId, lat, lng, dx, dy, radius, base, height, color, angle = 0, sides = 10) {
  const pts = [];
  for (let i = 0; i <= sides; i += 1) {
    const a = (i / sides) * Math.PI * 2;
    pts.push(toLngLat(lat, lng, dx + Math.cos(a) * radius, dy + Math.sin(a) * radius, angle));
  }
  return {
    type: 'Feature',
    properties: { obraId, base, height, color },
    geometry: { type: 'Polygon', coordinates: [pts] }
  };
}

export function tree3D(id, lat, lng, dx, dy, base, ang, scale = 1, blossom = null) {
  const f = [
    cyl(id, lat, lng, dx, dy, 0.75 * scale, base, base + 4.2 * scale, '#78350F', ang, 6),
    cyl(id, lat, lng, dx, dy, 3.1 * scale, base + 3.4 * scale, base + 6.5 * scale, '#15803D', ang, 9),
    cyl(id, lat, lng, dx + 0.5, dy - 0.3, 2.2 * scale, base + 6.2 * scale, base + 8.4 * scale, '#22C55E', ang, 8)
  ];
  if (blossom) f.push(cyl(id, lat, lng, dx - 0.4, dy + 0.4, 1.4 * scale, base + 7.2 * scale, base + 8.8 * scale, blossom, ang, 7));
  return f;
}

export function lamp3D(id, lat, lng, dx, dy, base, ang, dirY = 1) {
  return [
    cyl(id, lat, lng, dx, dy, 0.4, base, base + 8.8, '#64748B', ang, 6),
    box(id, lat, lng, dx, dy - dirY * 1.3, 0.6, 2.8, base + 8.5, base + 9.1, '#94A3B8', ang),
    box(id, lat, lng, dx, dy - dirY * 2.3, 1.2, 1.5, base + 8.1, base + 8.8, '#FEF08A', ang)
  ];
}

export function car3D(id, lat, lng, dx, dy, base, ang, color = '#0D5E8C') {
  return [
    box(id, lat, lng, dx, dy, 5.0, 2.3, base + 0.3, base + 1.4, color, ang),
    box(id, lat, lng, dx - 0.2, dy, 2.8, 1.9, base + 1.4, base + 2.3, '#E0F2FE', ang),
    box(id, lat, lng, dx + 2.4, dy, 0.25, 1.8, base + 0.6, base + 1.1, '#FEF08A', ang)
  ];
}

export function bench3D(id, lat, lng, dx, dy, base, ang) {
  return [
    box(id, lat, lng, dx, dy, 3.2, 1.0, base + 0.4, base + 1.0, '#92400E', ang),
    box(id, lat, lng, dx, dy + 0.4, 3.2, 0.3, base + 1.0, base + 1.8, '#B45309', ang)
  ];
}
