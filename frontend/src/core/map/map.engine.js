import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export function createTileLayer(mode = 'roads') {
  if (mode === 'hybrid') {
    return L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 20, attribution: '&copy; Esri World Imagery · La Perla, Callao' }
    );
  }
  // OpenStreetMap gratuito, sin API key requerida.
  // CartoCDN desde 2026 exige clave para rastertiles/voyager, se reemplazó por OSM.
  const layer = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    { maxZoom: 20, subdomains: 'abc', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · La Perla, Callao' }
  );
  return layer;
}

export function createCoastalMap(container, { center, zoom = 14.5, initialLayer = 'roads' }) {
  const map = L.map(container, {
    center,
    zoom,
    minZoom: 12,
    maxZoom: 20,
    zoomControl: false,
    preferCanvas: true
  });
  L.control.zoom({ position: 'bottomright' }).addTo(map);
  const baseLayer = createTileLayer(initialLayer).addTo(map);
  const trazadoGroup = L.layerGroup().addTo(map);
  const sectoresGroup = L.layerGroup().addTo(map);
  const markersGroup = L.layerGroup().addTo(map);
  const drawnGroup = L.layerGroup().addTo(map);

  return { map, baseLayer, trazadoGroup, sectoresGroup, markersGroup, drawnGroup, markerMap: new Map() };
}

export function fitDistrictBounds(map, boundary) {
  if (!map || !Array.isArray(boundary) || boundary.length < 3) return;
  const bounds = L.latLngBounds(boundary);
  map.fitBounds(bounds, { padding: [36, 36], maxZoom: 16 });
}

export function destroyCoastalMap(instance) {
  if (!instance?.map) return;
  instance.markerMap?.clear();
  instance.map.remove();
}
