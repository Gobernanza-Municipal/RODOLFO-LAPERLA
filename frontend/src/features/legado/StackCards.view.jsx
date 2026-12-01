import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LEGADO_STACK_OBRAS } from '@rodolfo-laperla/shared';
import { Reveal } from '../../components/Reveal.view.jsx';

function useStickyStackScale(hostRef) {
  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof window === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const slots = [...host.querySelectorAll('[data-stack-slot]')];
    let ticking = false;
    const update = () => {
      ticking = false;
      const total = slots.length;
      slots.forEach((slot, i) => {
        const card = slot.firstElementChild;
        const next = slots[i + 1];
        if (!card || !next) return;
        const rCur = slot.getBoundingClientRect();
        const rNext = next.getBoundingClientRect();
        const overlap = Math.max(0, Math.min(1, (rCur.bottom - rNext.top) / 340));
        const targetScale = 1 - (total - 1 - i) * 0.032;
        card.style.transform = `scale(${(1 - overlap * (1 - targetScale)).toFixed(4)})`;
      });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [hostRef]);
}

function StackCardItem({ obra }) {
  return (
    <article className="origin-top rounded-3xl border border-white/15 bg-gradient-to-br from-[#073358] via-[#04213C] to-[#081F38] p-6 shadow-2xl transition-transform duration-150 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
        <div className="flex items-baseline gap-4">
          <span className="text-4xl font-extrabold text-[#F5B800] sm:text-5xl">{obra.num}</span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#7DD3FC]">{obra.cat}</p>
            <h3 className="mt-0.5 text-xl font-extrabold sm:text-2xl">{obra.titulo}</h3>
          </div>
        </div>
        <a href={obra.targetHref} data-magnet="0.22" className="m-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#F5B800] bg-[#F5B800]/15 px-4 py-2 text-xs font-extrabold text-[#F5B800] hover:bg-[#F5B800] hover:text-[#04213C]">
          <span>Ver en Geovisor</span><ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
      <div className="mt-5 grid items-center gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-sm leading-relaxed text-slate-200">{obra.resumen}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {obra.metricas.map((m) => (
              <span key={m} className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#FDE047]">{m}</span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-white/15 lg:col-span-6">
          <img src={obra.foto} alt={obra.titulo} loading="lazy" className="aspect-[16/9] w-full object-cover" />
        </div>
      </div>
    </article>
  );
}

export function StackCardsView() {
  const hostRef = useRef(null);
  useStickyStackScale(hostRef);

  return (
    <section id="legado" aria-labelledby="legado-title" className="below-fold-section bg-[#04213C] py-16 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal variant="up" className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#14B8C4]">Legado en Territorio</p>
          <h2 id="legado-title" className="mt-1 text-3xl font-extrabold tracking-tight sm:text-5xl">Obras Emblemáticas de la Gestión</h2>
          <p className="mt-2 text-sm text-slate-300">Desliza hacia abajo para explorar las tarjetas apilables de las principales intervenciones en La Perla.</p>
        </Reveal>
        <div ref={hostRef} className="mt-10 space-y-8">
          {LEGADO_STACK_OBRAS.map((obra, i) => (
            <div key={obra.num} data-stack-slot={i} style={{ top: `${84 + i * 20}px` }} className="sticky">
              <StackCardItem obra={obra} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
