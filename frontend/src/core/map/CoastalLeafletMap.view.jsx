import React, { useEffect, useRef, useState } from 'react';
import { LA_PERLA_CENTER, LA_PERLA_DISTRICT_BOUNDARY } from '@rodolfo-laperla/shared';
import { createLeafletCoastalMap, destroyLeafletCoastalMap, switchLeafletTileLayer } from './leaflet.engine.js';
import { renderLeafletDrawnPoints, renderLeafletOverlays } from './leaflet.layers.js';
import { MapEngineToolbar } from './MapEngineToolbar.view.jsx';
import { MapBoundaryLegend, MapDrawOverlay, MapRecenterBar, useDrawPoints } from './MapOverlays.view.jsx';

const DISTRICT_BOUNDARY = [{ id: 'la-perla', label: 'Distrito de La Perla', color: '#F5B800', fillOpacity: 0.04, coords: LA_PERLA_DISTRICT_BOUNDARY }];

function useLeafletInit(containerRef, instanceRef, isDrawingRef, addPoint) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const instance = createLeafletCoastalMap(el, { center: LA_PERLA_CENTER, zoom: 14.5, initialLayer: 'roads' });
    instanceRef.current = instance;
    instance.map.fitBounds(LA_PERLA_DISTRICT_BOUNDARY, { padding: [14, 14], maxZoom: 16 });
    instance.map.on('click', (e) => { if (isDrawingRef.current) addPoint(e.latlng.lat, e.latlng.lng); });
    const refresh = () => instance.map.invalidateSize({ animate: false });
    const t1 = setTimeout(refresh, 180);
    const t2 = setTimeout(refresh, 550);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(refresh) : null;
    ro?.observe(el);
    return () => { clearTimeout(t1); clearTimeout(t2); ro?.disconnect(); destroyLeafletCoastalMap(instance); instanceRef.current = null; };
  }, [containerRef, instanceRef, isDrawingRef, addPoint]);
}

function useLeafletSync(instanceRef, prevIdRef, state) {
  const { layerMode, markers, selectedId, routeCoords, boundaries, showBoundaries, onSelect, selectedMarker, drawnPoints } = state;
  useEffect(() => {
    const inst = instanceRef.current;
    if (inst) inst.tileLayer = switchLeafletTileLayer(inst.map, inst.tileLayer, layerMode);
  }, [instanceRef, layerMode]);
  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    renderLeafletOverlays({ overlayGroup: inst.overlayGroup, markers, selectedId, routeCoords, boundaries, showBoundaries, onSelect });
    if (prevIdRef.current !== selectedId && selectedMarker?.coords) {
      prevIdRef.current = selectedId;
      inst.map.setView(selectedMarker.coords, inst.map.getZoom(), { animate: false });
    }
  }, [instanceRef, prevIdRef, markers, selectedId, routeCoords, boundaries, showBoundaries, onSelect, selectedMarker]);
  useEffect(() => {
    if (instanceRef.current) renderLeafletDrawnPoints(instanceRef.current.drawGroup, drawnPoints);
  }, [instanceRef, drawnPoints]);
}

export function CoastalLeafletMapView({ markers, selectedId, onSelect, sectors = [], routeCoords = null, heightClass = 'h-full min-h-[380px]', onSwitchEngine }) {
  const containerRef = useRef(null), instanceRef = useRef(null), prevIdRef = useRef(selectedId), isDrawingRef = useRef(false);
  const [layerMode, setLayerMode] = useState('roads');
  const [showNames, setShowNames] = useState(true);
  const [showBoundaries, setShowBoundaries] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const draw = useDrawPoints();
  const sectorBounds = sectors.filter((s) => Array.isArray(s.polygon)).map((s) => ({ id: s.id, label: s.label, color: s.color, coords: s.polygon }));
  const boundaries = showBoundaries ? [...DISTRICT_BOUNDARY, ...sectorBounds] : DISTRICT_BOUNDARY;
  const selectedMarker = markers.find((m) => m.id === selectedId) || markers[0];

  useEffect(() => {
    isDrawingRef.current = isDrawing;
    if (containerRef.current) containerRef.current.style.cursor = isDrawing ? 'crosshair' : '';
  }, [isDrawing]);

  useLeafletInit(containerRef, instanceRef, isDrawingRef, draw.addPoint);
  useLeafletSync(instanceRef, prevIdRef, { layerMode, markers, selectedId, routeCoords, boundaries, showBoundaries: true, onSelect, selectedMarker, drawnPoints: draw.drawnPoints });

  const handleRecenter = () => instanceRef.current?.map.fitBounds(LA_PERLA_DISTRICT_BOUNDARY, { padding: [14, 14], maxZoom: 16 });
  const handleToggleSectors = () => { const next = !showBoundaries; setShowBoundaries(next); if (next) handleRecenter(); };

  return (
    <div className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/25 bg-[#04213C] shadow-xl ${heightClass} ${showNames ? '' : 'hide-coastal-names'}`}>
      <div ref={containerRef} aria-label="Mapa 2D Leaflet del distrito de La Perla" className="z-0 h-full min-h-[380px] w-full flex-1" />
      <MapEngineToolbar engine="leaflet" onSwitchEngine={onSwitchEngine} showNames={showNames} onToggleNames={() => setShowNames((p) => !p)} showBoundaries={showBoundaries} onToggleSectors={handleToggleSectors} isDrawing={isDrawing} onToggleDrawing={() => setIsDrawing((p) => !p)} layerMode={layerMode} setLayerMode={setLayerMode} />
      <MapBoundaryLegend boundaries={boundaries} visible={showBoundaries} />
      <MapDrawOverlay isDrawing={isDrawing} draw={draw} />
      <MapRecenterBar onRecenter={handleRecenter} />
    </div>
  );
}
