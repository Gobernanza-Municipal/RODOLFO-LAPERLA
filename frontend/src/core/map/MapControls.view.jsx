import React from 'react';
import { Box, Check, Copy, Crosshair, Eye, EyeOff, Grid2x2, Layers, PenTool, Redo2, RotateCw, Route, Trash2, Undo2, X } from 'lucide-react';

const pill = (active, activeCls = 'border-[#F5B800] bg-[#F5B800] text-[#04213C]') =>
  `m-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${active ? activeCls : 'border-white/25 bg-[#04213C]/90 text-white hover:bg-[#0D5E8C]'}`;

export function MapTopToolbar({
  is3D, onToggle3D, showTrazado, setShowTrazado, showSectores, setShowSectores,
  showNames, setShowNames, isOrbiting, onToggleOrbit, isDrawing, setIsDrawing, layerMode, setLayerMode
}) {
  return (
    /* ── Toolbar anclado al mapa: inset-x-0 top-0 con padding para que nunca
       se salga del contenedor aunque la ventana se expanda ── */
    <div className="pointer-events-none absolute inset-x-0 top-0 z-[400] flex max-w-full flex-wrap items-start gap-1.5 p-3">
      {/* Grupo izquierdo */}
      <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
        <div className="flex items-center gap-0.5 rounded-full border border-white/25 bg-[#04213C]/90 p-0.5 shadow-lg backdrop-blur-md">
          <button type="button" onClick={() => onToggle3D(false)} aria-pressed={!is3D} className={`rounded-full px-3 py-1 text-[11px] font-extrabold transition ${!is3D ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/85 hover:text-white'}`}>Vista 2D</button>
          <button type="button" onClick={() => onToggle3D(true)} aria-pressed={is3D} className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold transition ${is3D ? 'bg-[#14B8C4] text-[#04213C]' : 'text-white/85 hover:text-white'}`}><Box className="h-3 w-3" /><span>Vista 3D</span></button>
        </div>
        <button type="button" onClick={() => setShowTrazado((p) => !p)} aria-pressed={showTrazado} className={pill(showTrazado)}><Route className="h-3.5 w-3.5" /><span>Trazado</span></button>
        <button type="button" onClick={() => setShowSectores((p) => !p)} aria-pressed={showSectores} className={pill(showSectores)}><Grid2x2 className="h-3.5 w-3.5" /><span>Sectores</span></button>
        <button type="button" onClick={() => setShowNames((p) => !p)} aria-pressed={showNames} className={pill(showNames)}>{showNames ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}<span>Nombres</span></button>
        <button type="button" onClick={onToggleOrbit} aria-pressed={isOrbiting} className={pill(isOrbiting, 'border-[#22D3EE] bg-[#22D3EE] text-[#04213C]')}><RotateCw className={`h-3.5 w-3.5 ${isOrbiting ? 'animate-spin' : ''}`} /><span>Orbitar 360°</span></button>
      </div>
      {/* Grupo derecho — empujado al extremo con ml-auto */}
      <div className="pointer-events-auto ml-auto flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setIsDrawing((p) => !p)}
          aria-pressed={isDrawing}
          className={pill(isDrawing, 'border-[#22D3EE] bg-[#22D3EE] text-[#04213C]')}
        >
          <PenTool className="h-3.5 w-3.5" />
          <span>{isDrawing ? 'Trazando…' : 'Trazar Coordenadas'}</span>
        </button>
        <div className="flex items-center gap-1 rounded-full border border-white/25 bg-[#04213C]/90 p-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
          <Layers className="ml-1.5 h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" />
          <button type="button" onClick={() => setLayerMode('hybrid')} className={`rounded-full px-2.5 py-1 transition ${layerMode === 'hybrid' ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/85 hover:text-white'}`}>Satélite</button>
          <button type="button" onClick={() => setLayerMode('roads')} className={`rounded-full px-2.5 py-1 transition ${layerMode === 'roads' ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/85 hover:text-white'}`}>Mapa</button>
        </div>
      </div>
    </div>
  );
}

export function MapSectorLegend({ showSectors, legendSectors, markers, selectedId, onSelect }) {
  if (!showSectors || !legendSectors.length) return null;
  return (
    <div aria-label="Leyenda de sectores de La Perla" className="absolute bottom-14 left-3 z-[400] hidden max-w-[240px] rounded-xl border border-white/20 bg-[#04213C]/90 p-2.5 text-[10px] text-white shadow-lg backdrop-blur-md sm:block">
      <p className="mb-1.5 font-extrabold uppercase tracking-wider text-[#F5B800]">Sectores · La Perla</p>
      <ul className="space-y-1">
        {legendSectors.map((sec) => {
          const isSelectable = markers.some((m) => m.id === sec.id);
          const isActive = sec.id === selectedId;
          return (
            <li key={sec.id}>
              <button type="button" disabled={!isSelectable} onClick={() => isSelectable && onSelect?.(sec.id)} className={`flex w-full items-center gap-1.5 rounded-md px-1.5 py-0.5 text-left transition ${isActive ? 'bg-white/15 font-extrabold text-white' : isSelectable ? 'text-white/85 hover:bg-white/10' : 'cursor-default text-white/80'}`}>
                <span aria-hidden="true" style={{ backgroundColor: sec.color || '#F5B800' }} className="h-2.5 w-2.5 shrink-0 rounded-sm ring-1 ring-white/50" />
                <span className="truncate">{sec.sectorCode ? `${sec.sectorCode} · ` : ''}{sec.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function DrawnPointsList({ drawnPoints, onRemovePoint }) {
  if (drawnPoints.length === 0) {
    return <p className="mt-2 rounded-lg border border-white/10 bg-[#021426] px-2.5 py-2 text-[10px] text-slate-300">Haz clic en el mapa para trazar puntos en La Perla.</p>;
  }
  return (
    <ol className="mt-2 max-h-28 space-y-1 overflow-y-auto rounded-lg border border-white/15 bg-[#021426] p-2 font-mono text-[10px] text-[#7DD3FC]">
      {drawnPoints.map(([lat, lng], idx) => (
        <li key={`${idx}-${lat}-${lng}`} className="flex items-center justify-between gap-2 rounded px-1 py-0.5 hover:bg-white/5">
          <span className="truncate"><strong className="text-[#F5B800]">{idx + 1}.</strong> [{lat}, {lng}]</span>
          <button type="button" onClick={() => onRemovePoint(idx)} aria-label={`Quitar punto ${idx + 1}`} className="rounded p-0.5 text-slate-400 hover:text-red-300"><X className="h-3 w-3" /></button>
        </li>
      ))}
    </ol>
  );
}

export function MapDrawPanel({ isDrawing, liveCoord, drawnPoints, redoStack, copied, onUndo, onRedo, onClear, onCopy, onRemovePoint, onRecenter }) {
  return (
    <>
      {(isDrawing || drawnPoints.length > 0) && (
        /* Panel de puntos: anclado a bottom-right, nunca más ancho que el mapa */
        <div className="absolute bottom-14 right-3 z-[400] w-80 max-w-[calc(100%-1.5rem)] rounded-xl border border-[#22D3EE]/50 bg-[#04213C]/95 p-3 text-[11px] text-white shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="block font-extrabold text-[#22D3EE]">Coordenadas ({drawnPoints.length})</span>
              {isDrawing && <span className="block font-mono text-[10px] text-[#F5B800]">{liveCoord ? `[${liveCoord[0]}, ${liveCoord[1]}]` : '— Haz clic en el mapa —'}</span>}
            </div>
            <div className="flex items-center gap-1">
              <button type="button" onClick={onUndo} disabled={!drawnPoints.length} aria-label="Retroceder" className="rounded-md bg-white/10 p-1 text-white hover:bg-white/20 disabled:opacity-35"><Undo2 className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={onRedo} disabled={!redoStack.length} aria-label="Avanzar" className="rounded-md bg-white/10 p-1 text-white hover:bg-white/20 disabled:opacity-35"><Redo2 className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={onClear} disabled={!drawnPoints.length && !redoStack.length} aria-label="Limpiar" className="rounded-md bg-white/10 p-1 text-white hover:bg-red-500/80 disabled:opacity-35"><Trash2 className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={onCopy} disabled={!drawnPoints.length} className="inline-flex items-center gap-1 rounded-md bg-[#F5B800] px-2.5 py-1 text-[10px] font-extrabold text-[#04213C] hover:bg-[#E0A600] disabled:opacity-35">
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? '¡Copiado!' : 'Copiar'}</span>
              </button>
            </div>
          </div>
          <DrawnPointsList drawnPoints={drawnPoints} onRemovePoint={onRemovePoint} />
        </div>
      )}
      {/* Botón Recentrar — siempre visible en bottom-left */}
      <div className="absolute bottom-3 left-3 z-[400]">
        <button type="button" onClick={onRecenter} className="m-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/20 bg-[#04213C]/90 px-3 py-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md hover:bg-[#F5B800] hover:text-[#04213C]">
          <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ver todas</span>
        </button>
      </div>
    </>
  );
}
