import L from 'leaflet';
import { createTileLayer } from './map.engine.js';
export { syncMarkers, syncDrawnLayers } from './map.markers.js';

export function setBaseLayerMode(instance, layerMode = 'roads') {
  if (!instance?.map) return;
  if (instance.baseLayer) instance.map.removeLayer(instance.baseLayer);
  instance.baseLayer = createTileLayer(layerMode).addTo(instance.map);
  instance.baseLayer.bringToBack();
}

function drawDistrictAndRoute(trazadoGroup, districtBoundary, routeCoords) {
  trazadoGroup.clearLayers();
  if (Array.isArray(districtBoundary) && districtBoundary.length >= 3) {
    L.polygon(districtBoundary, { color: '#FFFFFF', weight: 6, opacity: 0.95, fillColor: '#D93025', fillOpacity: 0.06, interactive: false }).addTo(trazadoGroup);
    L.polygon(districtBoundary, { color: '#D93025', weight: 3.5, opacity: 1, fill: false, interactive: false }).addTo(trazadoGroup);
  }
  if (Array.isArray(routeCoords) && routeCoords.length >= 2) {
    L.polyline(routeCoords, { color: '#F5B800', weight: 8, opacity: 0.35, interactive: false }).addTo(trazadoGroup);
    L.polyline(routeCoords, { color: '#FDE047', weight: 3.2, dashArray: '6, 5', opacity: 0.95, interactive: false }).addTo(trazadoGroup);
    routeCoords.forEach((pt) => L.circleMarker(pt, { radius: 5, color: '#04213C', weight: 2, fillColor: '#F5B800', fillOpacity: 1, interactive: false }).addTo(trazadoGroup));
  }
}

export function syncMapLayers(instance, { districtBoundary, sectors, routeCoords, showTrazado, showSectores }) {
  if (!instance?.map) return;
  const { map, trazadoGroup, sectoresGroup } = instance;

  sectoresGroup.clearLayers();
  if (Array.isArray(sectors)) {
    sectors.filter((s) => Array.isArray(s.polygon) && s.polygon.length >= 3).forEach((s) => {
      L.polygon(s.polygon, { color: s.color || '#14B8C4', weight: 2, opacity: 0.8, dashArray: '5, 5', fillColor: s.color || '#14B8C4', fillOpacity: 0.16, interactive: false }).addTo(sectoresGroup);
    });
  }

  drawDistrictAndRoute(trazadoGroup, districtBoundary, routeCoords);
  syncVisibility(map, instance, { showTrazado, showSectores });
}

export function syncVisibility(map, instance, { showTrazado, showSectores }) {
  if (!map || !instance) return;
  const { trazadoGroup, sectoresGroup } = instance;
  if (showTrazado) {
    if (!map.hasLayer(trazadoGroup)) trazadoGroup.addTo(map);
  } else if (map.hasLayer(trazadoGroup)) {
    map.removeLayer(trazadoGroup);
  }

  if (showTrazado && showSectores) {
    if (!map.hasLayer(sectoresGroup)) sectoresGroup.addTo(map);
  } else if (map.hasLayer(sectoresGroup)) {
    map.removeLayer(sectoresGroup);
  }
}
