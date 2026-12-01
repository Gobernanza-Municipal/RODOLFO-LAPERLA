import React from 'react';
import { ArrowRight, HardHat, HeartPulse, Map, Shield, TrendingUp, Users, CircleDot } from 'lucide-react';
import { Reveal } from '../../components/Reveal.view.jsx';
import { PhotoBackdrop } from '../../components/PhotoBackdrop.view.jsx';
import { useImpacto } from './useImpacto.hook.js';

const CATEGORY_ICONS = {
  seguridad: Shield,
  infraestructura: HardHat,
  educacion: TrendingUp,
  salud: HeartPulse,
  proteccion: Users,
  deporte: CircleDot
};

function ImpactoCategoryCards({ categorias, activeCategory, activeCategoryId, setActiveCategoryId }) {
  return (
    <>
      <Reveal variant="up" delay={80}>
        <div role="tablist" aria-label="Categorías de impacto" className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          {categorias.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            const CatIcon = CATEGORY_ICONS[cat.id] || Shield;
            return (
              <button key={cat.id} role="tab" type="button" aria-selected={isActive} onClick={() => setActiveCategoryId(cat.id)} className={`touch-target m-btn inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm ${isActive ? 'bg-[#F5B800] text-[#04213C] shadow-lg ring-1 ring-[#F5B800]' : 'border border-white/35 bg-[#113A5E]/80 text-white hover:bg-[#194B75]'}`}>
                <CatIcon className="h-4 w-4 shrink-0" aria-hidden="true" /><span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </Reveal>
      <Reveal variant="scale" delay={140}>
        <div key={activeCategoryId} className="mt-8 grid gap-6 md:grid-cols-3">
          {activeCategory.cards.map((card, idx) => (
            <article key={card.slug} data-tilt-card style={{ '--stagger': idx }} className="stagger-card gpu-card group flex flex-col justify-between rounded-[1.35rem] border-[1.5px] border-white/35 bg-[#12395B]/85 p-5 shadow-2xl backdrop-blur-md hover:border-[#F5B800]">
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-white">{card.title}</h3>
                <p className="mt-1.5 text-lg font-extrabold text-[#F5B800]">{card.result}</p>
                <p className="mt-1.5 text-sm font-medium text-slate-200">{card.benefit}</p>
              </div>
              <div className="mt-4">
                <div className="m-zoom overflow-hidden rounded-2xl">
                  <img src={card.image} alt={card.alt} loading="lazy" className="img-zoom aspect-[16/11] w-full object-cover" />
                </div>
                {card.linkHref && (
                  <a href={card.linkHref} className="m-link-draw mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#7DD3FC] hover:text-[#F5B800]">
                    <span>{card.linkLabel}</span><ArrowRight className="m-arrow-icon h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </>
  );
}

export function ImpactoView({ onNavigate }) {
  const { categorias, activeCategory, activeCategoryId, setActiveCategoryId } = useImpacto();

  return (
    <section id="impacto" aria-labelledby="impacto-title" className="below-fold-section relative overflow-hidden bg-[#072642] py-16 text-white">
      <PhotoBackdrop src="/img/fondos/fondo-bahia-costa-verde.jpg" tone="navy" parallaxSpeed={0.15} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto max-w-3xl text-center">
          <h2 id="impacto-title" className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Impacto en la comunidad</h2>
          <div className="mx-auto mt-3 h-1.5 w-32 rounded-full bg-[#F5B800]" />
          <p className="mt-3 text-base font-medium text-slate-200 sm:text-lg">La Perla · Obras, servicios y Geovisor sincronizado 2023–2026</p>
          {onNavigate && (
            <div className="mt-5 flex flex-wrap items-center justify-center">
              <a
                href="/geovisor"
                target="_blank"
                rel="noopener noreferrer"
                className="m-btn inline-flex min-h-[48px] items-center gap-2.5 rounded-full border-2 border-[#F5B800] bg-[#F5B800] px-7 py-2 text-sm font-extrabold text-[#04213C] shadow-2xl transition hover:bg-[#E0A600] hover:border-[#E0A600] hover:shadow-[0_0_28px_rgba(245,184,0,0.5)]"
              >
                <Map className="h-5 w-5" aria-hidden="true" />
                <span>Ver Mapa Interactivo de Obras</span>
              </a>
            </div>
          )}
        </Reveal>
        <ImpactoCategoryCards categorias={categorias} activeCategory={activeCategory} activeCategoryId={activeCategoryId} setActiveCategoryId={setActiveCategoryId} />
      </div>
    </section>
  );
}
