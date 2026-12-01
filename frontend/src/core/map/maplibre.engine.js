import { Map as MapLibreMap, NavigationControl, Marker, LngLatBounds } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { getMapStyle } from './maplibre.tiles.js';
import {
  buildBoundariesGeoJSON, buildRouteGeoJSON, buildDrawnGeoJSON, buildMarkers3DHitboxGeoJSON, createCoastalPinElement
} from './maplibre.layers.js';
import { createThreeObrasLayer } from './map.three.layer.js';

function addVectorSources(map) {
  if (!map.getSource('coastal-boundaries-src')) {
    map.addSource('coastal-boundaries-src', { type: 'geojson', data: buildBoundariesGeoJSON([]) });
    map.addLayer({ id: 'coastal-boundaries-fill', type: 'fill', source: 'coastal-boundaries-src', paint: { 'fill-color': ['get', 'color'], 'fill-opacity': 0.1 } });
    map.addLayer({ id: 'coastal-boundaries-casing', type: 'line', source: 'coastal-boundaries-src', layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': '#04213C', 'line-width': 5.5, 'line-opacity': 0.85 } });
    map.addLayer({ id: 'coastal-boundaries-line', type: 'line', source: 'coastal-boundaries-src', layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': 3, 'line-dasharray': [4, 2.5], 'line-opacity': 1 } });
  }
  if (!map.getSource('coastal-route-src')) {
    map.addSource('coastal-route-src', { type: 'geojson', data: buildRouteGeoJSON(null) });
    map.addLayer({ id: 'coastal-route-glow', type: 'line', source: 'coastal-route-src', paint: { 'line-color': '#F5B800', 'line-width': 9, 'line-opacity': 0.35 } });
    map.addLayer({ id: 'coastal-route-dash', type: 'line', source: 'coastal-route-src', paint: { 'line-color': '#FDE047', 'line-width': 3.5, 'line-dasharray': [3, 2], 'line-opacity': 0.98 } });
  }
  if (!map.getSource('coastal-drawn-src')) {
    map.addSource('coastal-drawn-src', { type: 'geojson', data: buildDrawnGeoJSON([]) });
    map.addLayer({ id: 'coastal-drawn-line', type: 'line', source: 'coastal-drawn-src', paint: { 'line-color': '#22D3EE', 'line-width': ['case', ['==', ['get', 'kind'], 'close'], 2, 3.5], 'line-opacity': ['case', ['==', ['get', 'kind'], 'close'], 0.7, 0.95] } });
  }
  if (!map.getSource('coastal-3d-hitbox-src')) {
    map.addSource('coastal-3d-hitbox-src', { type: 'geojson', data: buildMarkers3DHitboxGeoJSON([]) });
    map.addLayer({ id: 'coastal-3d-hitbox', type: 'fill-extrusion', source: 'coastal-3d-hitbox-src', paint: { 'fill-extrusion-color': ['get', 'color'], 'fill-extrusion-height': ['get', 'height'], 'fill-extrusion-base': ['get', 'base'], 'fill-extrusion-opacity': 0.01 } });
  }
}

function syncPinMarkers(map, pinMarkers, markers, selectedId, onSelect) {
  while (pinMarkers.length) pinMarkers.pop().remove();
  markers.forEach((item) => {
    if (!Array.isArray(item.coords) || item.coords.length < 2) return;
    const el = createCoastalPinElement(item, String(item.id) === String(selectedId));
    el.addEventListener('click', (ev) => { ev.stopPropagation(); onSelect?.(item.id); });
    pinMarkers.push(new Marker({ element: el, anchor: 'bottom' }).setLngLat([item.coords[1], item.coords[0]]).addTo(map));
  });
}

function fitBoundsCoords(map, boundaries, is3D) {
  const bounds = new LngLatBounds();
  let count = 0;
  boundaries.forEach((entry) => {
    const coords = Array.isArray(entry?.coords) ? entry.coords : entry;
    if (Array.isArray(coords)) coords.forEach(([lat, lng]) => { bounds.extend([lng, lat]); count += 1; });
  });
  if (!count) return;
  map.fitBounds(bounds, { padding: { top: 44, bottom: 54, left: 32, right: 32 }, maxZoom: 15.8, pitch: is3D ? 60 : 0, bearing: is3D ? -16 : 0, duration: 800 });
}

function bindMapEvents(map, st, ensureLayers, syncOverlays, syncDrawnPoints, onMapClick) {
  map.on('error', () => {
    if (!st.styleReady && !st.fellBack) { st.fellBack = true; map.setStyle(getMapStyle(st.layerMode, true)); }
  });
  map.on('click', (e) => onMapClick?.({ lat: e.lngLat.lat, lng: e.lngLat.lng }));
  map.on('click', 'coastal-3d-hitbox', (e) => {
    const id = e.features?.[0]?.properties?.markerId;
    const match = (st.lastOverlayArgs?.markers || []).find((m) => String(m.id) === String(id));
    if (match) st.lastOverlayArgs?.onSelect?.(match.id);
  });
  map.on('mouseenter', 'coastal-3d-hitbox', () => { map.getCanvas().style.cursor = 'pointer'; });
  map.on('mouseleave', 'coastal-3d-hitbox', () => { map.getCanvas().style.cursor = ''; });
  map.on('style.load', () => {
    st.styleReady = true;
    ensureLayers();
    if (st.lastOverlayArgs) syncOverlays(st.lastOverlayArgs);
    if (st.lastDrawnPoints.length) syncDrawnPoints(st.lastDrawnPoints);
  });
}

function createOverlaySyncers(map, st) {
  const sync3DVis = () => {
    const vis = st.is3D ? 'visible' : 'none';
    if (map.getLayer('coastal-3d-hitbox')) map.setLayoutProperty('coastal-3d-hitbox', 'visibility', vis);
    if (map.getLayer('obras-three-pbr')) map.setLayoutProperty('obras-three-pbr', 'visibility', vis);
  };
  const ensureLayers = () => {
    addVectorSources(map);
    if (!st.threeLayer) st.threeLayer = createThreeObrasLayer(st.lastOverlayArgs?.markers || []);
    if (!map.getLayer('obras-three-pbr')) map.addLayer(st.threeLayer);
    st.threeLayer.setNamesVisible(st.showNames);
    sync3DVis();
  };
  const syncOverlays = (args) => {
    st.lastOverlayArgs = args;
    if (!st.styleReady && map.isStyleLoaded()) st.styleReady = true;
    if (!st.styleReady) return;
    ensureLayers();
    const { markers = [], selectedId, routeCoords, boundaries = [], showBoundaries = true, onSelect } = args;
    map.getSource('coastal-boundaries-src')?.setData(buildBoundariesGeoJSON(showBoundaries ? boundaries : []));
    map.getSource('coastal-route-src')?.setData(buildRouteGeoJSON(routeCoords));
    map.getSource('coastal-3d-hitbox-src')?.setData(buildMarkers3DHitboxGeoJSON(markers));
    st.threeLayer?.setObras(markers);
    syncPinMarkers(map, st.pinMarkers, markers, selectedId, onSelect);
    sync3DVis();
    map.triggerRepaint();
  };
  const syncDrawnPoints = (pts = []) => {
    st.lastDrawnPoints = pts;
    if (st.styleReady && map.getSource('coastal-drawn-src')) map.getSource('coastal-drawn-src').setData(buildDrawnGeoJSON(pts));
    while (st.drawMarkers.length) st.drawMarkers.pop().remove();
    pts.forEach(([lat, lng], i) => {
      const el = document.createElement('div');
      el.className = 'coastal-draw-pin';
      el.textContent = String(i + 1);
      st.drawMarkers.push(new Marker({ element: el, anchor: 'center' }).setLngLat([lng, lat]).addTo(map));
    });
  };
  return { sync3DVis, ensureLayers, syncOverlays, syncDrawnPoints };
}

export function createMapLibreCoastalMap(container, { center, zoom = 14.8, initialLayer = 'roads', initial3D = true, onMapClick } = {}) {
  const st = { layerMode: initialLayer, fellBack: false, styleReady: false, is3D: Boolean(initial3D), showNames: true, orbitRaf: null, threeLayer: null, lastOverlayArgs: null, lastDrawnPoints: [], pinMarkers: [], drawMarkers: [] };
  const map = new MapLibreMap({ container, center: [center[1], center[0]], zoom, minZoom: 13, maxZoom: 20, pitch: st.is3D ? 56 : 0, bearing: st.is3D ? -16 : 0, maxPitch: 75, antialias: true, trackResize: true, style: getMapStyle(st.layerMode, false) });
  map.addControl(new NavigationControl({ visualizePitch: true }), 'top-left');
  const { sync3DVis, ensureLayers, syncOverlays, syncDrawnPoints } = createOverlaySyncers(map, st);
  bindMapEvents(map, st, ensureLayers, syncOverlays, syncDrawnPoints, onMapClick);
  const stopOrbit = () => { if (st.orbitRaf) { cancelAnimationFrame(st.orbitRaf); st.orbitRaf = null; } };

  return {
    map, syncOverlays, syncDrawnPoints, stopOrbit, resize: () => map.resize(),
    setLayerMode: (m) => { if (m === st.layerMode) return; st.layerMode = m; st.fellBack = false; st.styleReady = false; map.setStyle(getMapStyle(m, false)); },
    set3D: (next) => { stopOrbit(); st.is3D = Boolean(next); sync3DVis(); map.easeTo({ pitch: st.is3D ? 56 : 0, bearing: st.is3D ? -16 : 0, duration: 650 }); return st.is3D; },
    toggleOrbit: () => { if (st.orbitRaf) { stopOrbit(); return false; } const step = () => { map.rotateTo((map.getBearing() + 0.35) % 360, { duration: 0 }); st.orbitRaf = requestAnimationFrame(step); }; st.orbitRaf = requestAnimationFrame(step); return true; },
    setNamesVisible: (v) => { st.showNames = Boolean(v); map.getContainer().classList.toggle('hide-coastal-names', !st.showNames); st.threeLayer?.setNamesVisible(st.showNames); map.triggerRepaint(); return st.showNames; },
    flyToMarker: (mk) => { if (!mk?.coords) return; stopOrbit(); map.easeTo({ center: [mk.coords[1], mk.coords[0]], zoom: Math.max(map.getZoom(), 16.5), pitch: st.is3D ? 62 : 0, bearing: st.is3D ? -18 : 0, duration: 750 }); },
    fitBoundaries: (b) => { stopOrbit(); fitBoundsCoords(map, b, st.is3D); },
    destroy: () => { stopOrbit(); while (st.pinMarkers.length) st.pinMarkers.pop().remove(); while (st.drawMarkers.length) st.drawMarkers.pop().remove(); map.remove(); }
  };
}
