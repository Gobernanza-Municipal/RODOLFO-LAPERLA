export function toClosedLngLatRing(latLngCoords = []) {
  if (!Array.isArray(latLngCoords) || latLngCoords.length < 3) return null;
  const ring = latLngCoords.map(([lat, lng]) => [lng, lat]);
  const [f, l] = [ring[0], ring[ring.length - 1]];
  if (f[0] !== l[0] || f[1] !== l[1]) ring.push([f[0], f[1]]);
  return ring;
}

export function buildBoundariesGeoJSON(boundaries = []) {
  const features = [];
  boundaries.forEach((entry, idx) => {
    const ring = toClosedLngLatRing(Array.isArray(entry?.coords) ? entry.coords : entry);
    if (!ring) return;
    features.push({
      type: 'Feature',
      id: entry?.id || `boundary-${idx}`,
      properties: { id: entry?.id || `boundary-${idx}`, label: entry?.label || 'Distrito de La Perla', color: entry?.color || '#F5B800' },
      geometry: { type: 'Polygon', coordinates: [ring] }
    });
  });
  return { type: 'FeatureCollection', features };
}

export function buildRouteGeoJSON(routeCoords = null) {
  if (!Array.isArray(routeCoords) || routeCoords.length < 2) return { type: 'FeatureCollection', features: [] };
  return {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: routeCoords.map(([lat, lng]) => [lng, lat]) } }]
  };
}

export function buildDrawnGeoJSON(drawnPoints = []) {
  const features = [];
  if (drawnPoints.length >= 2) {
    features.push({ type: 'Feature', properties: { kind: 'path' }, geometry: { type: 'LineString', coordinates: drawnPoints.map(([lat, lng]) => [lng, lat]) } });
  }
  if (drawnPoints.length >= 3) {
    const first = drawnPoints[0], last = drawnPoints[drawnPoints.length - 1];
    features.push({ type: 'Feature', properties: { kind: 'close' }, geometry: { type: 'LineString', coordinates: [[last[1], last[0]], [first[1], first[0]]] } });
  }
  return { type: 'FeatureCollection', features };
}

function toLocalLngLat(lat, lng, dx, dy) {
  return [lng + dx / (111320 * Math.cos((lat * Math.PI) / 180)), lat + dy / 111320];
}

export function buildMarkers3DHitboxGeoJSON(markers = []) {
  const features = [];
  markers.forEach((m) => {
    if (!Array.isArray(m.coords) || m.coords.length < 2) return;
    const [lat, lng] = m.coords;
    const ring = [[-36, -28], [36, -28], [36, 28], [-36, 28], [-36, -28]].map(([x, y]) => toLocalLngLat(lat, lng, x, y));
    features.push({
      type: 'Feature',
      properties: { markerId: String(m.id), base: 0, height: 24, color: m.color || '#F5B800' },
      geometry: { type: 'Polygon', coordinates: [ring] }
    });
  });
  return { type: 'FeatureCollection', features };
}

export function createCoastalPinElement(marker, isSelected) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `coastal-pin3d${isSelected ? ' is-active' : ''}`;
  btn.style.setProperty('--pin-c', marker.color || '#F5B800');
  btn.setAttribute('aria-label', marker.name || marker.label || 'Obra en La Perla');
  const code = marker.sectorCode || marker.id;
  const title = marker.name ?? marker.label ?? '';
  btn.innerHTML = `<span class="coastal-pin3d-card"><span class="coastal-pin3d-code">${code}</span><span class="coastal-pin3d-text">${title}</span></span><span class="coastal-pin3d-stem"></span><span class="coastal-pin3d-dot"></span>`;
  return btn;
}
