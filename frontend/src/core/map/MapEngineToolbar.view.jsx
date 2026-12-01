import React from 'react';
import { Box, Eye, EyeOff, Grid2x2, Layers, Map as MapIcon, PenTool, RotateCw } from 'lucide-react';

function EngineSwitchGroup({ engine, onSwitchEngine }) {
  const isLeaflet = engine === 'leaflet';
  return (
    <div role="group" aria-label="Selector de motor de mapa" className="flex items-center gap-1 rounded-full border border-white/25 bg-[#04213C]/90 p-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
      <button type="button" onClick={() => !isLeaflet && onSwitchEngine?.('leaflet')} aria-pressed={isLeaflet} title="Cambiar a Leaflet 2D con perímetros trazados" className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${isLeaflet ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/85 hover:text-white'}`}>
        <MapIcon className="h-3.5 w-3.5" aria-hidden="true" /><span>2D Leaflet</span>
      </button>
      <button type="button" onClick={() => isLeaflet && onSwitchEngine?.('maplibre')} aria-pressed={!isLeaflet} title="Cambiar a MapLibre 3D con estructuras 3D" className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${!isLeaflet ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/85 hover:text-white'}`}>
        <Box className="h-3.5 w-3.5" aria-hidden="true" /><span>3D MapLibre</span>
      </button>
    </div>
  );
}

function Map3DControls({ is3D, onToggle3D, isOrbiting, onToggleOrbit }) {
  return (
    <>
      <button type="button" onClick={onToggle3D} aria-pressed={is3D} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${is3D ? 'border-[#F5B800] bg-[#F5B800] text-[#04213C]' : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'}`}>
        <Box className="h-3.5 w-3.5" aria-hidden="true" /><span>{is3D ? 'Vista 3D' : 'Vista 2D'}</span>
      </button>
      <button type="button" onClick={onToggleOrbit} aria-pressed={isOrbiting} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${isOrbiting ? 'coastal-orbit-active border-[#14B8C4] bg-[#14B8C4] text-[#04213C]' : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'}`}>
        <RotateCw className={`h-3.5 w-3.5 ${isOrbiting ? 'animate-spin' : ''}`} aria-hidden="true" /><span>Rotar 360°</span>
      </button>
    </>
  );
}

export function MapEngineToolbar({
  engine, onSwitchEngine, is3D, onToggle3D, isOrbiting, onToggleOrbit, showNames, onToggleNames,
  showBoundaries, onToggleSectors, isDrawing, onToggleDrawing, layerMode, setLayerMode
}) {
  return (
    <div className="absolute right-3 top-3 z-[400] flex max-w-[calc(100%-3.5rem)] flex-wrap items-center justify-end gap-1.5">
      <EngineSwitchGroup engine={engine} onSwitchEngine={onSwitchEngine} />
      {engine === 'maplibre' && (
        <Map3DControls is3D={is3D} onToggle3D={onToggle3D} isOrbiting={isOrbiting} onToggleOrbit={onToggleOrbit} />
      )}
      <button type="button" onClick={onToggleNames} aria-pressed={showNames} title={showNames ? 'Ocultar nombres de obras' : 'Mostrar nombres de obras'} className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${showNames ? 'border-white/30 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]' : 'border-white/20 bg-[#04213C]/70 text-white/65 hover:text-white'}`}>
        {showNames ? <Eye className="h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" /> : <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />}
        <span>{showNames ? 'Nombres' : 'Sin nombres'}</span>
      </button>
      <button type="button" onClick={onToggleSectors} aria-pressed={showBoundaries} title={showBoundaries ? 'Ocultar perímetros trazados' : 'Mostrar perímetros trazados'} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${showBoundaries ? 'border-[#F5B800] bg-[#F5B800] text-[#04213C]' : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'}`}>
        <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" /><span>Sectores</span>
      </button>
      <button type="button" onClick={onToggleDrawing} aria-pressed={isDrawing} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${isDrawing ? 'border-[#22D3EE] bg-[#22D3EE] text-[#04213C]' : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'}`}>
        <PenTool className="h-3.5 w-3.5" aria-hidden="true" /><span>{isDrawing ? 'Trazando...' : 'Trazar'}</span>
      </button>
      <div className="flex items-center gap-1 rounded-full border border-white/25 bg-[#04213C]/90 p-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
        <Layers className="ml-1.5 h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" />
        <button type="button" onClick={() => setLayerMode('hybrid')} className={`rounded-full px-2.5 py-1 transition ${layerMode === 'hybrid' ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/85 hover:text-white'}`}>Satélite</button>
        <button type="button" onClick={() => setLayerMode('roads')} className={`rounded-full px-2.5 py-1 transition ${layerMode === 'roads' ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/85 hover:text-white'}`}>Mapa</button>
      </div>
    </div>
  );
}
