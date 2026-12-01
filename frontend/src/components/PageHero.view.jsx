import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from './Reveal.view.jsx';

export function PageHeroView({ eyebrow, title, description, image = '/img/hero-mirador-laperla.jpg', onNavigate }) {
  return (
    <section className="relative flex min-h-[340px] items-center overflow-hidden bg-[#04213C] text-white md:min-h-[420px]">
      <img src={image} alt="" aria-hidden="true" fetchPriority="high" loading="eager" className="hero-ken-burns absolute inset-0 h-full w-full object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 opacity-95" style={{ background: 'linear-gradient(68deg, #04213C 0%, #0D5E8C 58%, #14B8C4 100%)', mixBlendMode: 'multiply' }} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#04213C]/90 via-[#04213C]/50 to-transparent" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        <Reveal variant="up" className="max-w-2xl">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="m-btn mb-5 inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-extrabold text-white backdrop-blur-md hover:bg-[#F5B800] hover:text-[#04213C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver al inicio</span>
          </button>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F5B800] sm:text-sm">{eyebrow}</p>
          <h1 className="mt-2 text-3xl font-extrabold uppercase leading-[1.06] tracking-tight text-white sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
