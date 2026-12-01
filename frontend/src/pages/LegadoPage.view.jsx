import React from 'react';
import { MAYOR_PROFILE, portalMeta } from '@rodolfo-laperla/shared';
import { PageHeroView } from '../components/PageHero.view.jsx';
import { OceanWaveDivider } from '../components/OceanWaveDivider.view.jsx';
import { Reveal } from '../components/Reveal.view.jsx';
import { ComparadorView } from '../features/comparador/index.js';
import { StackCardsView } from '../features/legado/index.js';

export function LegadoPageView({ onNavigate }) {
  return (
    <>
      <PageHeroView
        eyebrow="Legado, Comparador y Trayectoria"
        title="Obras que transforman La Perla"
        description="Compara el antes y ahora de nuestras obras emblemáticas, recorre las tarjetas apilables de proyectos entregados y conoce la visión de gestión de Rodolfo Adrianzén."
        image="/img/parque-batifora-laperla.jpg"
        onNavigate={onNavigate}
      />
      <ComparadorView />
      <OceanWaveDivider topColor="#FAF7F2" bottomColor="#04213C" />
      <StackCardsView />
      <OceanWaveDivider topColor="#04213C" bottomColor="#FAF7F2" />
      <section className="bg-[#FAF7F2] py-16 text-[#04213C]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Reveal variant="up">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D5E8C]">Trayectoria y Vocación de Servicio</p>
            <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">{MAYOR_PROFILE.headline}</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">{MAYOR_PROFILE.subheadline}</p>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {MAYOR_PROFILE.storySections.map((s, idx) => (
              <Reveal key={s.id} variant="up" delay={idx * 90}>
                <article className="gpu-card h-full rounded-3xl border border-[#04213C]/10 bg-white p-6 shadow-lg">
                  <span className="inline-block rounded-full bg-[#F5B800] px-3 py-0.5 text-xs font-extrabold text-[#04213C]">
                    {portalMeta.movimiento} · {portalMeta.periodo}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-[#04213C]">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
