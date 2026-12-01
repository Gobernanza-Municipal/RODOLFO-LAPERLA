import React from 'react';
import { CheckCircle2, Compass, MapPin, Shield, Users } from 'lucide-react';
import { MAPA_OBRAS_PUNTOS, TERRITORIO_POINTS, TERRITORIO_SEASONS } from '@rodolfo-laperla/shared';

const OBRA_IMAGES = {
  1: '/img/galeria/mirador/mirador-06.webp',
  4: '/img/galeria/complejo-batiffora/complejo-batiffora-01.webp',
  9: '/img/comparador/parque-heroes-despues.webp',
  13: '/img/galeria/pistas-ayacucho/pistas-ayacucho-01.webp'
};

function ObrasSidebarPanel({ activeObra, selectedObraId, setSelectedObraId, query, setQuery, filteredObras }) {
  const thumb = OBRA_IMAGES[activeObra.id] || '/img/galeria/mirador/mirador-05.webp';
  return (
    <>
      <div className="overflow-hidden rounded-2xl bg-[#FAF7F2] text-[#04213C] shadow-lg">
        <img src={thumb} alt={activeObra.name} className="aspect-[16/9] w-full object-cover" />
        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#F5B800] px-2.5 py-0.5 text-[11px] font-extrabold">Obra #{activeObra.id}</span>
            <span className="font-mono text-[10px] font-bold text-[#0D5E8C]">{activeObra.coords[0].toFixed(4)}, {activeObra.coords[1].toFixed(4)}</span>
          </div>
          <h2 className="mt-2 text-lg font-extrabold leading-snug">{activeObra.name}</h2>
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#0D5E8C]"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{activeObra.sector}</p>
          <p className="mt-3 text-[11px] font-extrabold uppercase tracking-wider text-[#0D5E8C]">¿Por qué se hizo?</p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{activeObra.why}</p>
          <p className="mt-2.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0D5E8C]">Impacto vecinal</p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{activeObra.impact}</p>
          {activeObra.fuenteUrl && (
            <a href={activeObra.fuenteUrl} target="_blank" rel="noopener noreferrer" className="mt-2.5 inline-block text-[11px] font-bold text-[#0D5E8C] underline hover:text-[#04213C]">Fuente: {activeObra.fuente || 'Portal Oficial'} ↗</a>
          )}
        </div>
      </div>
      <div className="mt-4">
        <p className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#F5B800]"><Compass className="h-3.5 w-3.5" aria-hidden="true" />Lista de obras y servicios 3D ({filteredObras.length})</p>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar obra, parque o sector..." aria-label="Buscar obra en La Perla" className="mb-2.5 w-full rounded-xl border border-white/20 bg-[#04213C] px-3 py-2 text-xs text-white placeholder:text-sky-200/60 focus:border-[#F5B800] focus:outline-none" />
        <ul className="space-y-2">
          {filteredObras.map((pt) => {
            const isActive = pt.id === selectedObraId;
            return (
              <li key={pt.id}>
                <button type="button" onClick={() => setSelectedObraId(pt.id)} className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${isActive ? 'border-[#F5B800] bg-[#F5B800] text-[#04213C] shadow-md' : 'border-white/10 bg-white/5 text-white hover:bg-white/15'}`}>
                  <span style={{ backgroundColor: isActive ? '#04213C' : pt.color }} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${isActive ? 'text-[#F5B800]' : 'text-[#04213C]'}`}>{pt.id}</span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold">{pt.name}</p>
                    <p className={`truncate text-[10px] ${isActive ? 'text-[#04213C]/80' : 'text-sky-200/80'}`}>{pt.sector}</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

function SectoresSidebarPanel({ activeSector, activeSeasonData, selectedSectorId, setSelectedSectorId, selectedSeason, setSelectedSeason }) {
  return (
    <>
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F5B800]">Año</span>
        <div className="inline-flex rounded-full border border-white/20 bg-[#021426] p-0.5 text-[11px] font-extrabold">
          {TERRITORIO_SEASONS.map((s) => (
            <button key={s} type="button" onClick={() => setSelectedSeason(s)} className={`rounded-full px-2.5 py-1 transition ${selectedSeason === s ? 'bg-[#F5B800] text-[#04213C]' : 'text-white/75 hover:text-white'}`}>{s}</button>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl bg-[#FAF7F2] text-[#04213C] shadow-lg">
        {activeSector.image && <img src={activeSector.image} alt={activeSector.alt || activeSeasonData.title} className="aspect-[16/9] w-full object-cover" />}
        <div className="p-4">
          <span className="inline-block rounded-full bg-[#F5B800] px-2.5 py-0.5 text-[10px] font-extrabold">{activeSector.sectorCode} · Gestión {selectedSeason}</span>
          <h2 className="mt-1.5 text-base font-extrabold">{activeSeasonData.title}</h2>
          <p className="mt-1 text-[11px] font-bold text-[#0D5E8C]">{activeSector.sector}</p>
          <p className="mt-2 text-xs leading-relaxed text-slate-700">{activeSeasonData.detail}</p>
          <div className="mt-3 space-y-1.5 border-t border-slate-200 pt-2.5 text-[11px]">
            <p className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-[#0D5E8C]" /><strong>Equipo:</strong> {activeSeasonData.team}</p>
            <p className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-[#0D5E8C]" /><strong>Alcance:</strong> {activeSeasonData.beneficiaries}</p>
          </div>
          <span className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#14B8C4]/25 px-3 py-1.5 text-[11px] font-extrabold text-[#04213C]"><CheckCircle2 className="h-3.5 w-3.5 text-[#0D5E8C]" />{activeSeasonData.badge}</span>
        </div>
      </div>
      <ul className="mt-4 space-y-2">
        {TERRITORIO_POINTS.map((pt) => {
          const isActive = pt.id === selectedSectorId;
          return (
            <li key={pt.id}>
              <button type="button" onClick={() => setSelectedSectorId(pt.id)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${isActive ? 'border-[#F5B800] bg-[#F5B800] text-[#04213C] shadow-md' : 'border-white/10 bg-white/5 text-white hover:bg-white/15'}`}>
                <span style={{ backgroundColor: isActive ? '#04213C' : pt.color }} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${isActive ? 'text-[#F5B800]' : 'text-[#04213C]'}`}>{pt.sectorCode}</span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold">{pt.label}</p>
                  <p className={`truncate text-[10px] ${isActive ? 'text-[#04213C]/80' : 'text-sky-200/80'}`}>{pt.sector}</p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function GeovisorSidebarView(props) {
  const { mode } = props;
  return (
    <aside aria-label="Panel lateral del Geovisor de La Perla" className="z-20 flex w-full max-w-[360px] shrink-0 flex-col border-r border-white/15 bg-[#062B4E] sm:w-[360px]">
      <div className="flex-1 overflow-y-auto p-4">
        {mode === 'obras' ? <ObrasSidebarPanel {...props} /> : <SectoresSidebarPanel {...props} />}
      </div>
    </aside>
  );
}
