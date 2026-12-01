import React, { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { RECONOCIMIENTOS_LIST, SLOGAN } from '@rodolfo-laperla/shared';
import { Reveal } from '../../components/Reveal.view.jsx';

function TimelineItem({ item, idx, isOpen, onToggle, onClose }) {
  return (
    <div style={{ '--stagger': idx }} className="stagger-card relative">
      <button
        type="button"
        onClick={() => onToggle(item.slug)}
        aria-label={`Alternar ${item.title}`}
        className={`absolute -left-9 top-3.5 flex items-center justify-center rounded-full transition-all duration-300 sm:-left-11 ${
          isOpen
            ? 'h-7 w-7 scale-110 border-[3px] border-[#F5B800] bg-[#FAF5E8] shadow-[0_0_0_5px_rgba(245,184,0,0.3)]'
            : 'left-[-33px] sm:left-[-41px] h-5 w-5 border-[3px] border-[#F5B800] bg-[#FAF5E8] hover:scale-110'
        }`}
      >
        <span className={`rounded-full bg-[#F5B800] transition-transform duration-300 ${isOpen ? 'h-2.5 w-2.5 scale-100' : 'h-2 w-2 scale-0'}`} />
      </button>
      <button
        type="button"
        onClick={() => onToggle(item.slug)}
        aria-expanded={isOpen}
        className={`touch-target m-btn flex w-full items-center justify-between gap-4 rounded-xl px-5 py-3.5 text-left text-base font-extrabold transition-all duration-300 sm:text-lg ${
          isOpen
            ? 'bg-[#F5B800] text-[#04213C] shadow-lg ring-2 ring-[#F5B800]'
            : 'border-[1.5px] border-white/80 bg-[#04213C]/75 text-white hover:translate-x-1 hover:border-[#F5B800] hover:bg-[#073358]/85'
        }`}
      >
        <span>{item.title}</span>
        <ChevronDown className={`h-5 w-5 shrink-0 stroke-[2.5] transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#04213C]' : 'rotate-0 text-white'}`} aria-hidden="true" />
      </button>
      <div aria-hidden={!isOpen} className={`grid transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? 'mt-1.5 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0 pointer-events-none'}`}>
        <div className="overflow-hidden">
          <div className={`relative rounded-2xl bg-[#FAF5E8] p-5 pr-12 text-[#04213C] shadow-xl transition-transform duration-350 ${isOpen ? 'translate-y-0 scale-100' : '-translate-y-2 scale-[0.98]'}`}>
            <button type="button" onClick={onClose} tabIndex={isOpen ? 0 : -1} aria-label={`Cerrar ${item.title}`} className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full text-[#04213C] transition hover:rotate-90 hover:bg-[#04213C]/10">
              <X className="h-5 w-5 stroke-[2.4]" />
            </button>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D5E8C]">{item.entity}</p>
            <h3 className="mt-1 text-base font-extrabold text-[#04213C]">El logro</h3>
            <p className="mt-0.5 text-sm font-medium text-[#04213C]/90">{item.achievement}</p>
            <h3 className="mt-3 text-base font-extrabold text-[#04213C]">¿Cómo se impulsó?</h3>
            <p className="mt-0.5 text-sm leading-relaxed text-[#04213C]/90">{item.howObtained}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReconocimientosView() {
  const [openSlug, setOpenSlug] = useState('primera-veterinaria-y-foros-uni-2024');
  const toggleItem = (slug) => setOpenSlug((prev) => (prev === slug ? null : slug));

  return (
    <section id="reconocimientos" aria-labelledby="reconocimientos-title" className="below-fold-section relative overflow-hidden bg-[#062848] py-16 text-white">
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <Reveal variant="left" className="lg:col-span-5">
          <figure className="overflow-hidden rounded-3xl border-2 border-[#F5B800]/50 bg-[#04213C] p-3 shadow-2xl">
            <img src="/img/veterinaria-laperla.jpg" alt="Atención en la primera Veterinaria Municipal de La Perla" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-[1.02]" />
            <figcaption className="mt-3 px-2 text-center text-xs font-bold text-[#F5B800]">
              1.ª Veterinaria Municipal y Gestión Sostenible · La Perla (2023–2026)
            </figcaption>
          </figure>
        </Reveal>
        <Reveal variant="right" delay={100} className="lg:col-span-7">
          <h2 id="reconocimientos-title" className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Hitos y Respaldo</h2>
          <p className="mt-1 text-lg font-extrabold text-[#F5B800] sm:text-2xl">El trabajo detrás de cada logro en La Perla</p>
          <div className="relative mt-7 pl-9 sm:pl-11">
            <div aria-hidden="true" className="absolute bottom-6 left-[11px] top-6 w-[3px] bg-gradient-to-b from-[#F5B800] via-[#FDE047] to-[#F5B800] sm:left-[13px]" />
            <div className="space-y-4">
              {RECONOCIMIENTOS_LIST.map((item, idx) => (
                <TimelineItem key={item.slug} item={item} idx={idx} isOpen={openSlug === item.slug} onToggle={toggleItem} onClose={() => setOpenSlug(null)} />
              ))}
            </div>
          </div>
          <p className="mt-7 text-xl font-extrabold text-[#F5B800]">{SLOGAN}</p>
        </Reveal>
      </div>
    </section>
  );
}
