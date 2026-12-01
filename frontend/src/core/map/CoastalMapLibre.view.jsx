import React, { useEffect, useRef, useState } from 'react';
import { LA_PERLA_CENTER, LA_PERLA_DISTRICT_BOUNDARY } from '@rodolfo-laperla/shared';
import { createMapLibreCoastalMap } from './maplibre.engine.js';
import { MapEngineToolbar } from './MapEngineToolbar.view.jsx';
import { MapBoundaryLegend, MapDrawOverlay, MapRecenterBar, useDrawPoints } from './MapOverlays.view.jsx';

const DISTRICT_BOUNDARY = [{ id: 'la-perla', label: 'Distrito de La Perla', color: '#F5B800', coords: LA_PERLA_DISTRICT_BOUNDARY }];
const FIT_EXTENT = DISTRICT_BOUNDARY;

function useMapLibreInit(containerRef, wrapperRef, instanceRef, isDrawingRef, addPoint) {
  useEffect(() => {
    const el = containerRef.current, wrap = wrapperRef.current;
    if (!el) return undefined;
    const inst = createMapLibreCoastalMap(el, {
      center: LA_PERLA_CENTER, zoom: 14.8, initialLayer: 'roads', initial3D: true,
      onMapClick: ({ lat, lng }) => { if (isDrawingRef.current) addPoint(lat, lng); }
    });
    instanceRef.current = inst;
    inst.fitBoundaries(FIT_EXTENT);
    let raf = null;
    const resize = () => { if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (el.offsetWidth && el.offsetHeight) inst.resize(); }); };
    const t1 = setTimeout(resize, 180), t2 = setTimeout(resize, 550);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(el);
    if (wrap) ro?.observe(wrap);
    window.addEventListener('resize', resize, { passive: true });
    return () => { if (raf) cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); ro?.disconnect(); window.removeEventListener('resize', resize); inst.destroy(); instanceRef.current = null; };
  }, [containerRef, wrapperRef, instanceRef, isDrawingRef, addPoint]);
}

function useMapLibreSync(instanceRef, prevIdRef, state) {
  const { layerMode, markers, selectedId, routeCoords, boundaries, showBoundaries, onSelect, selectedMarker, setIsOrbiting, drawnPoints } = state;
  useEffect(() => { instanceRef.current?.setLayerMode(layerMode); }, [instanceRef, layerMode]);
  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    inst.syncOverlays({ markers, selectedId, routeCoords, boundaries, showBoundaries, onSelect });
    if (prevIdRef.current !== selectedId && selectedMarker?.coords) {
      prevIdRef.current = selectedId;
      setIsOrbiting(false);
      inst.flyToMarker(selectedMarker);
    }
  }, [instanceRef, prevIdRef, markers, selectedId, routeCoords, boundaries, showBoundaries, onSelect, selectedMarker, setIsOrbiting]);
  useEffect(() => { instanceRef.current?.syncDrawnPoints(drawnPoints); }, [instanceRef, drawnPoints]);
}

export function CoastalMapLibreView({ markers, selectedId, onSelect, sectors = [], routeCoords = null, heightClass = 'h-full min-h-[380px]', onSwitchEngine }) {
  const wrapperRef = useRef(null), containerRef = useRef(null), instanceRef = useRef(null), prevIdRef = useRef(selectedId), isDrawingRef = useRef(false);
  const [layerMode, setLayerMode] = useState('roads');
  const [is3D, setIs3D] = useState(true);
  const [isOrbiting, setIsOrbiting] = useState(false);
  const [showNames, setShowNames] = useState(true);
  const [showBoundaries, setShowBoundaries] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const draw = useDrawPoints();
  const sectorBounds = sectors.filter((s) => Array.isArray(s.polygon)).map((s) => ({ id: s.id, label: s.label, color: s.color, coords: s.polygon }));
  const boundaries = showBoundaries ? [...DISTRICT_BOUNDARY, ...sectorBounds] : DISTRICT_BOUNDARY;
  const selectedMarker = markers.find((m) => m.id === selectedId) || markers[0];

  useEffect(() => { isDrawingRef.current = isDrawing; containerRef.current?.classList.toggle('is-coord-mode', isDrawing); }, [isDrawing]);
  useMapLibreInit(containerRef, wrapperRef, instanceRef, isDrawingRef, draw.addPoint);
  useMapLibreSync(instanceRef, prevIdRef, { layerMode, markers, selectedId, routeCoords, boundaries, showBoundaries: true, onSelect, selectedMarker, setIsOrbiting, drawnPoints: draw.drawnPoints });

  const handleToggle3D = () => { const i = instanceRef.current; if (i) { setIs3D(i.set3D(!is3D)); setIsOrbiting(false); } };
  const handleToggleOrbit = () => { const i = instanceRef.current; if (!i) return; if (!is3D) { i.set3D(true); setIs3D(true); } setIsOrbiting(i.toggleOrbit()); };
  const handleToggleNames = () => { const i = instanceRef.current; if (i) setShowNames(i.setNamesVisible(!showNames)); };
  const handleRecenter = () => { setIsOrbiting(false); instanceRef.current?.fitBoundaries(FIT_EXTENT); };
  const handleToggleSectors = () => { const next = !showBoundaries; setShowBoundaries(next); if (next) handleRecenter(); };

  return (
    <div ref={wrapperRef} className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/25 bg-[#04213C] shadow-xl ${heightClass}`}>
      <div ref={containerRef} aria-label="Geovisor 3D MapLibre interactivo del distrito de La Perla" className="coastal-map-canvas absolute inset-0 z-0 h-full w-full" />
      <MapEngineToolbar engine="maplibre" onSwitchEngine={onSwitchEngine} is3D={is3D} onToggle3D={handleToggle3D} isOrbiting={isOrbiting} onToggleOrbit={handleToggleOrbit} showNames={showNames} onToggleNames={handleToggleNames} showBoundaries={showBoundaries} onToggleSectors={handleToggleSectors} isDrawing={isDrawing} onToggleDrawing={() => setIsDrawing((p) => !p)} layerMode={layerMode} setLayerMode={setLayerMode} />
      <MapBoundaryLegend boundaries={boundaries} visible={showBoundaries} />
      <MapDrawOverlay isDrawing={isDrawing} draw={draw} />
      <MapRecenterBar onRecenter={handleRecenter} />
    </div>
  );
}
