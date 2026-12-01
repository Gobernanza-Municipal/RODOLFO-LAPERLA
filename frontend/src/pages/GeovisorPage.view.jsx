import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Box, Building2, Compass, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { COSTANERA_LA_PERLA_ROUTE, MAPA_OBRAS_PUNTOS, TERRITORIO_POINTS } from '@rodolfo-laperla/shared';
import { CoastalGoogleMapView } from '../core/map/CoastalGoogleMap.view.jsx';
import { GeovisorSidebarView } from './GeovisorSidebar.view.jsx';

function GeovisorHeader({ mode, setMode, sidebarOpen, setSidebarOpen, onNavigate }) {
  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#04213C] px-4 py-2.5 shadow-lg">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => onNavigate?.('/')} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20">
          <ArrowLeft className="h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" /><span>Portal</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5B800] text-[#04213C] shadow"><Box className="h-4 w-4" aria-hidden="true" /></span>
          <div>
            <h1 className="text-sm font-extrabold leading-tight sm:text-base">Geovisor · La Perla 3D</h1>
            <p className="text-[11px] text-sky-200/85">Estructuras 3D con nombre de cada obra, rotación 360° y perímetros trazados</p>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="inline-flex rounded-full border border-white/20 bg-[#021426] p-1 text-xs font-extrabold">
          <button type="button" onClick={() => setMode('obras')} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 transition ${mode === 'obras' ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/80 hover:text-white'}`}>
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" /><span>Obras ({MAPA_OBRAS_PUNTOS.length})</span>
          </button>
          <button type="button" onClick={() => setMode('sectores')} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 transition ${mode === 'sectores' ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/80 hover:text-white'}`}>
            <Compass className="h-3.5 w-3.5" aria-hidden="true" /><span>Sectores ({TERRITORIO_POINTS.length})</span>
          </button>
        </div>
        <button type="button" onClick={() => setSidebarOpen((p) => !p)} aria-label={sidebarOpen ? 'Ocultar lista' : 'Mostrar lista'} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20">
          {sidebarOpen ? <PanelLeftClose className="h-4 w-4 text-[#F5B800]" /> : <PanelLeftOpen className="h-4 w-4 text-[#F5B800]" />}
          <span className="hidden md:inline">{sidebarOpen ? 'Ocultar lista' : 'Ver lista'}</span>
        </button>
      </div>
    </header>
  );
}

export function GeovisorPageView({ onNavigate }) {
  const [mode, setMode] = useState('obras');
  const [selectedObraId, setSelectedObraId] = useState(MAPA_OBRAS_PUNTOS[0].id);
  const [selectedSectorId, setSelectedSectorId] = useState(TERRITORIO_POINTS[0].id);
  const [selectedSeason, setSelectedSeason] = useState('2026');
  const [query, setQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => { document.title = 'Geovisor · La Perla — Rodolfo Adrianzén'; }, []);

  const filteredObras = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? MAPA_OBRAS_PUNTOS.filter((p) => `${p.name} ${p.sector} ${p.anio || ''} ${p.impact}`.toLowerCase().includes(q)) : MAPA_OBRAS_PUNTOS;
  }, [query]);

  const obraMarkers = useMemo(() => filteredObras.map((pt) => ({ ...pt, label: pt.name, badgeText: `${pt.id}. ${pt.name}` })), [filteredObras]);
  const activeObra = filteredObras.find((p) => p.id === selectedObraId) || filteredObras[0] || MAPA_OBRAS_PUNTOS[0];
  const activeSector = TERRITORIO_POINTS.find((p) => p.id === selectedSectorId) || TERRITORIO_POINTS[0];
  const activeSeasonData = activeSector.seasons[selectedSeason] || activeSector.seasons['2026'];

  return (
    <div className="flex h-[100dvh] w-screen flex-col overflow-hidden bg-[#04213C] text-white">
      <GeovisorHeader mode={mode} setMode={setMode} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} onNavigate={onNavigate} />
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {sidebarOpen && (
          <GeovisorSidebarView mode={mode} activeObra={activeObra} selectedObraId={selectedObraId} setSelectedObraId={setSelectedObraId} query={query} setQuery={setQuery} filteredObras={filteredObras} activeSector={activeSector} activeSeasonData={activeSeasonData} selectedSectorId={selectedSectorId} setSelectedSectorId={setSelectedSectorId} selectedSeason={selectedSeason} setSelectedSeason={setSelectedSeason} />
        )}
        <main className="relative min-h-0 min-w-0 flex-1 p-2 sm:p-3">
          <CoastalGoogleMapView
            markers={mode === 'obras' ? obraMarkers : TERRITORIO_POINTS}
            selectedId={mode === 'obras' ? activeObra.id : selectedSectorId}
            onSelect={mode === 'obras' ? setSelectedObraId : setSelectedSectorId}
            sectors={TERRITORIO_POINTS}
            routeCoords={mode === 'obras' ? COSTANERA_LA_PERLA_ROUTE : null}
            heightClass="h-full min-h-full"
          />
        </main>
      </div>
    </div>
  );
}
