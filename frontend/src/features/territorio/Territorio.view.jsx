import React from 'react';
import { Building2, CheckCircle2, ExternalLink, HeartPulse, MapPin, Shield, Sparkles, Users, Waves } from 'lucide-react';
import { TERRITORIO_INTRO, PREVENCION_CARDS, COSTANERA_LA_PERLA_ROUTE } from '@rodolfo-laperla/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { CoastalGoogleMapView } from '../../core/map/CoastalGoogleMap.view.jsx';
import { useTerritorio } from './useTerritorio.hook.js';

const POINT_ICONS = {
  costanera: Waves,
  'perla-baja': HeartPulse,
  'benjamin-doig': Building2,
  'perla-alta': Shield
};

function SectorDetailCard({ selectedSeason, selectedPointId, activePoint, activeDetail, ActiveIcon }) {
  return (
    <article key={`${selectedSeason}-${selectedPointId}`} className="animate-panel-enter group flex flex-col justify-between overflow-hidden rounded-2xl bg-[#FAF7F2] text-[#04213C] shadow-xl lg:col-span-5">
      <div>
        <div className="flex items-center justify-between bg-[#F5B800] px-5 py-3.5">
          <h3 className="text-lg font-extrabold">{activeDetail.title}</h3>
          <ActiveIcon className="h-6 w-6 text-[#04213C]" aria-hidden="true" />
        </div>
        {activePoint.image && (
          <div className="relative overflow-hidden bg-[#04213C]">
            <img src={activePoint.image} alt={activePoint.alt || activeDetail.title} loading="lazy" className="img-zoom aspect-[16/9] w-full object-cover" />
            <span className="absolute left-3 top-3 rounded-full bg-[#04213C]/85 px-3 py-1 text-[11px] font-extrabold text-[#F5B800]">Año {selectedSeason}</span>
          </div>
        )}
        <div className="p-5">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#04213C]/10 px-3 py-1 text-[11px] font-bold text-[#04213C]">
            <MapPin className="h-3 w-3 text-[#0D5E8C]" />{activePoint.sector}
          </span>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">{activeDetail.detail}</p>
          <dl className="mt-4 space-y-2 border-t border-slate-200 pt-3 text-xs">
            <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-[#0D5E8C]" /><dt className="font-extrabold">Equipo:</dt><dd className="text-slate-700">{activeDetail.team}</dd></div>
            <div className="flex items-center gap-2"><Users className="h-4 w-4 text-[#0D5E8C]" /><dt className="font-extrabold">Alcance:</dt><dd className="text-slate-700">{activeDetail.beneficiaries}</dd></div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#0D5E8C]" /><dt className="font-extrabold">Coordenadas:</dt><dd className="font-mono text-[11px] text-slate-600">{activePoint.coords[0].toFixed(4)}, {activePoint.coords[1].toFixed(4)}</dd></div>
          </dl>
        </div>
      </div>
      <div className="px-5 pb-5">
        <span className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#14B8C4]/25 px-4 py-2 text-xs font-extrabold text-[#04213C]">
          <CheckCircle2 className="h-4 w-4 text-[#0D5E8C]" /><span>{activeDetail.badge}</span>
        </span>
      </div>
    </article>
  );
}

function PrevencionGrid() {
  return (
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      {PREVENCION_CARDS.map((card, idx) => (
        <Reveal key={card.slug} variant="up" delay={idx * 110}>
          <article className="gpu-card flex h-full flex-col justify-between rounded-2xl border border-[#14B8C4]/30 bg-white p-6 shadow-sm">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#0D5E8C]">{card.subtitle}</span>
              <h3 className="mt-2 text-lg font-extrabold text-[#04213C]">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.description}</p>
            </div>
            <a href={card.actionHref} target="_blank" rel="noopener noreferrer" className="m-link-draw mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0D5E8C] hover:text-[#04213C]">
              <span>{card.actionLabel}</span><ExternalLink className="m-arrow-icon h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function TerritorioView() {
  const { seasons, points, selectedSeason, setSelectedSeason, selectedPointId, setSelectedPointId, activePoint, activeDetail } = useTerritorio();
  const ActiveIcon = POINT_ICONS[activePoint.id] || Sparkles;

  return (
    <section id="territorio" aria-labelledby="territorio-title" className="below-fold-section bg-[#FAF7F2] py-16 text-[#04213C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3"><span className="rounded-xl bg-[#F5B800] px-3 py-1 text-lg font-extrabold text-[#04213C]">03.</span><h2 id="territorio-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Mapa Distrital y Sectores de La Perla</h2></div>
            <div className="mt-2 h-1.5 w-44 rounded-full bg-[#14B8C4]" />
          </div>
          <div role="group" aria-label="Selector de año" className="relative inline-grid rounded-full border border-[#04213C]/20 bg-white p-1 shadow-sm" style={{ gridTemplateColumns: `repeat(${seasons.length}, minmax(0, 1fr))` }}>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-1 left-1 top-1 rounded-full bg-[#F5B800] shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ width: `calc((100% - 0.5rem) / ${seasons.length})`, transform: `translate3d(${Math.max(0, seasons.indexOf(selectedSeason)) * 100}%, 0, 0)` }} />
            {seasons.map((season) => (
              <button key={season} type="button" onClick={() => setSelectedSeason(season)} aria-pressed={selectedSeason === season} className={`touch-target relative z-10 rounded-full px-4 py-1.5 text-xs font-extrabold transition-colors duration-300 ${selectedSeason === season ? 'text-[#04213C]' : 'text-[#04213C]/75 hover:text-[#04213C]'}`}>
                {season}
              </button>
            ))}
          </div>
        </Reveal>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-700">{TERRITORIO_INTRO}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {points.map((pt) => {
            const Icon = POINT_ICONS[pt.id] || Sparkles;
            const isSelected = pt.id === selectedPointId;
            return (
              <button key={pt.id} type="button" onClick={() => setSelectedPointId(pt.id)} className={`touch-target m-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold ${isSelected ? 'bg-[#04213C] text-[#F5B800] shadow-md ring-2 ring-[#F5B800]' : 'border border-[#04213C]/15 bg-white text-[#04213C] hover:bg-slate-100'}`}>
                <Icon className="h-4 w-4" aria-hidden="true" /><span>{pt.sectorCode} · {pt.label}</span>
              </button>
            );
          })}
        </div>
        <Reveal variant="scale" delay={100} className="mt-5 grid items-stretch gap-6 rounded-3xl border-2 border-[#0D5E8C]/20 bg-gradient-to-br from-[#064E77] via-[#0B6E99] to-[#084469] p-4 shadow-2xl sm:p-6 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-7">
            <CoastalGoogleMapView markers={points} sectors={points} selectedId={selectedPointId} onSelect={setSelectedPointId} routeCoords={COSTANERA_LA_PERLA_ROUTE} />
          </div>
          <SectorDetailCard selectedSeason={selectedSeason} selectedPointId={selectedPointId} activePoint={activePoint} activeDetail={activeDetail} ActiveIcon={ActiveIcon} />
        </Reveal>
        <PrevencionGrid />
      </div>
    </section>
  );
}
