import React, { useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, MoveHorizontal } from 'lucide-react';
import { COMPARADOR_OBRAS } from '@rodolfo-laperla/shared';
import { Reveal } from '../../components/Reveal.view.jsx';

function PanelMedia({ side, label }) {
  if (side.foto) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#04213C]">
        <img
          src={side.foto}
          alt={`${label} — ${side.titulo}`}
          loading="lazy"
          decoding="async"
          className="pointer-events-none h-full w-full select-none object-cover object-center"
        />
      </div>
    );
  }
  return (
    <div
      style={{ background: `linear-gradient(135deg, ${side.bg?.[0] || '#1E293B'}, ${side.bg?.[1] || '#0F172A'})` }}
      className="flex h-full w-full flex-col justify-end p-6 text-white sm:p-8"
    >
      <p className="max-w-md text-lg font-extrabold leading-snug text-[#FDE047] sm:text-xl">{side.titulo}</p>
      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-200">{side.detalle}</p>
    </div>
  );
}

function SplitSliderStage({ obra, pos, setPos }) {
  return (
    <div className="flex flex-col md:col-span-7 lg:col-span-8">
      <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden rounded-3xl border-2 border-[#04213C]/15 bg-[#04213C] shadow-2xl select-none md:min-h-[380px]">
        <div className="absolute inset-0"><PanelMedia side={obra.ahora} label="Ahora" /></div>
        <div style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} className="absolute inset-0">
          <PanelMedia side={obra.antes} label="Antes" />
        </div>
        <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-black/70 px-3 py-1 text-xs font-extrabold tracking-wide text-white backdrop-blur-sm">ANTES</span>
        <span className="pointer-events-none absolute right-4 top-4 z-10 rounded-full bg-[#04213C]/95 px-3 py-1 text-xs font-extrabold tracking-wide text-[#F5B800] ring-1 ring-[#F5B800]/50 backdrop-blur-sm">AHORA</span>
        <div style={{ left: `${pos}%` }} className="pointer-events-none absolute inset-y-0 z-20 -ml-0.5 w-1 bg-[#F5B800] shadow-[0_0_14px_rgba(245,184,0,0.9)]">
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#04213C] bg-[#F5B800] text-[#04213C] shadow-xl">
            <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
        <input type="range" min={0} max={100} value={pos} aria-label={`Deslizar para comparar el antes y el ahora de ${obra.nombre}`} onChange={(e) => setPos(Number(e.target.value))} className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0" />
      </div>
      <p className="mt-3 text-xs font-medium text-slate-600 sm:text-sm">
        <strong className="text-[#04213C]">Antes:</strong> {obra.antes.titulo} <span className="text-[#0D5E8C]">→</span> <strong className="text-[#04213C]">Ahora:</strong> {obra.ahora.titulo}
      </p>
    </div>
  );
}

function ComparadorAside({ obra, onNavigate }) {
  return (
    <aside aria-live="polite" className="flex flex-col justify-between rounded-3xl border border-[#04213C]/10 bg-[#04213C] p-6 text-white shadow-xl md:col-span-5 lg:col-span-4">
      <div>
        <span className="inline-block rounded-full bg-[#F5B800]/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#F5B800]">Obra culminada verificada</span>
        <h3 className="mt-2.5 text-xl font-extrabold leading-snug sm:text-2xl">{obra.nombre}</h3>
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F5B800]" aria-hidden="true" />{obra.lugar}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-slate-200">{obra.ahora.detalle}</p>
        <dl className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-1">
          {obra.datos.map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-white/10 px-3.5 py-2.5">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-300">{k}</dt>
              <dd className="mt-0.5 text-sm font-extrabold text-[#F5B800]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4">
        <button type="button" onClick={() => onNavigate?.('/geovisor')} className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F5B800] hover:underline">
          <span>Ver ficha en el Geovisor</span><ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        {obra.fuenteUrl && (
          <a href={obra.fuenteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-white/25">
            <span>Ver fuente</span><ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </aside>
  );
}

export function ComparadorView({ onNavigate }) {
  const [idx, setIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const obra = COMPARADOR_OBRAS[idx] || COMPARADOR_OBRAS[0];

  return (
    <section id="antes-ahora" aria-labelledby="comparador-title" className="below-fold-section border-t border-slate-200/80 bg-[#FAF7F2] py-16 text-[#04213C] lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0D5E8C]">05 · ANTES Y AHORA · Transformación Verificable</p>
          <h2 id="comparador-title" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Desliza para comparar el estado previo y el resultado en La Perla</h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">Mueve el control central de izquierda a derecha para contrastar el antes y el después de las obras entregadas.</p>
        </Reveal>
        <div role="tablist" aria-label="Seleccionar obra culminada para comparar" className="mt-6 flex flex-wrap gap-2.5">
          {COMPARADOR_OBRAS.map((item, i) => (
            <button key={item.id} role="tab" type="button" aria-selected={i === idx} onClick={() => { setIdx(i); setPos(50); }} className={`touch-target m-btn rounded-full px-4 py-2 text-xs font-extrabold ${i === idx ? 'bg-[#04213C] text-[#F5B800] shadow-md ring-2 ring-[#F5B800]' : 'border border-[#04213C]/15 bg-white text-[#04213C] hover:bg-slate-100'}`}>
              {item.nombre}
            </button>
          ))}
        </div>
        <div key={obra.id} className="animate-panel-enter mt-6 grid items-stretch gap-6 md:grid-cols-12">
          <SplitSliderStage obra={obra} pos={pos} setPos={setPos} />
          <ComparadorAside obra={obra} onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}
