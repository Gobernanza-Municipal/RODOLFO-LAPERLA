import React from 'react';
import { Award, Briefcase, Sun, Users, X, MapPin } from 'lucide-react';
import { MAYOR_PROFILE, portalMeta } from '@rodolfo-laperla/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { AnimatedMetric } from '../../components/AnimatedMetric.view.jsx';
import { useConoceme } from './useConoceme.hook.js';

function CardIcon({ type }) {
  if (type === 'briefcase') return <Briefcase className="h-8 w-8 shrink-0 stroke-[1.7] text-[#04213C]" aria-hidden="true" />;
  if (type === 'handUsers') return <Users className="h-8 w-8 shrink-0 stroke-[1.7] text-[#04213C]" aria-hidden="true" />;
  if (type === 'award') return <Award className="h-8 w-8 shrink-0 stroke-[1.7] text-[#04213C]" aria-hidden="true" />;
  return <Sun className="h-8 w-8 shrink-0 stroke-[1.7] text-[#04213C]" aria-hidden="true" />;
}

function HeroHeadline() {
  return (
    <h1 id="conoceme-title" className="text-2xl font-extrabold uppercase leading-[1.06] tracking-tight text-white drop-shadow-[0_3px_14px_rgba(4,33,60,0.45)] sm:text-3xl md:text-4xl lg:text-[2.9rem] xl:text-[3.2rem]">
      <span className="block">
        {MAYOR_PROFILE.heroHeadlineLine1.split(' ').map((word, idx) => (
          <React.Fragment key={word}>
            <span className="hero-word-mask"><span style={{ '--word-delay': `${idx * 65}ms` }} className="hero-word-inner">{word}</span></span>{' '}
          </React.Fragment>
        ))}
      </span>
      <span className="block text-[#F5B800]">
        {MAYOR_PROFILE.heroHeadlineLine2.split(' ').map((word, idx) => (
          <React.Fragment key={word}>
            <span className="hero-word-mask"><span style={{ '--word-delay': `${(idx + 3) * 65}ms` }} className="hero-word-inner">{word}</span></span>{' '}
          </React.Fragment>
        ))}
      </span>
    </h1>
  );
}

function PreviewStatsGrid() {
  return (
    <div className="relative z-20 mx-auto -mt-10 max-w-7xl px-4 pb-8 sm:-mt-12 sm:px-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MAYOR_PROFILE.previewCards.map((card, idx) => (
          <Reveal key={card.id} variant="up" delay={idx * 75}>
            <a href={card.targetHref} className="gpu-card group flex h-full items-center gap-4 rounded-2xl border border-slate-200/90 bg-white px-5 py-4 text-[#04213C] shadow-[0_10px_28px_-8px_rgba(4,33,60,0.22)] hover:border-[#F5B800] hover:ring-2 hover:ring-[#F5B800]">
              <CardIcon type={card.icon} />
              <div className="min-w-0 leading-tight">
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <strong className="text-2xl font-extrabold tracking-tight text-[#04213C]"><AnimatedMetric value={card.metric} /></strong>
                  {card.inlineLabel && <span className="text-sm font-bold text-[#0D5E8C]">{card.inlineLabel}</span>}
                </div>
                <span className="block text-sm font-bold text-[#04213C]">{card.line1}</span>
                {card.line2 && <span className="block text-xs font-medium text-slate-600">{card.line2}</span>}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function StoryDialog({ dialogRef, closeStory }) {
  return (
    <dialog ref={dialogRef} closedby="any" aria-labelledby="historia-modal-title">
      <div className="w-full overflow-y-auto rounded-3xl bg-[#FAF7F2] p-6 text-[#04213C] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D5E8C]">{MAYOR_PROFILE.fullName} · {MAYOR_PROFILE.role}</p>
            <h1 id="historia-modal-title" className="mt-1 text-xl font-extrabold sm:text-2xl">{MAYOR_PROFILE.headline}</h1>
          </div>
          <button type="button" onClick={closeStory} aria-label="Cerrar historia" className="touch-target flex items-center justify-center rounded-full bg-slate-200/80 text-[#04213C] hover:bg-slate-300">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-4 text-sm font-semibold leading-relaxed text-[#0D5E8C]">{MAYOR_PROFILE.heroIntro}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{MAYOR_PROFILE.subheadline}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {MAYOR_PROFILE.timelineMilestones.map((item) => (
            <article key={item.year} className="rounded-2xl border border-[#14B8C4]/30 bg-white p-4">
              <span className="inline-block rounded-full bg-[#F5B800] px-3 py-0.5 text-xs font-extrabold text-[#04213C]">{item.year}</span>
              <h2 className="mt-2 text-sm font-extrabold">{item.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 space-y-4">
          {MAYOR_PROFILE.storySections.map((block) => (
            <article key={block.id} className="rounded-2xl bg-[#04213C] p-5 text-white">
              <h2 className="text-sm font-extrabold text-[#F5B800]">{block.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-100 sm:text-sm">{block.body}</p>
            </article>
          ))}
        </div>
      </div>
    </dialog>
  );
}

function MayorHeroPortrait() {
  return (
    <div className="hero-photo-settle relative mx-auto flex w-full max-w-[220px] flex-col items-center sm:max-w-[245px] md:max-w-[295px] lg:max-w-[345px] xl:max-w-[375px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 bottom-6 top-8 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(245,184,0,0.28),rgba(20,184,196,0.18)_55%,transparent_75%)] blur-2xl" />
      <img
        src="/img/perfil-alcalde-laperla.png"
        alt={`${MAYOR_PROFILE.fullName}, ${MAYOR_PROFILE.role}`}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="relative z-10 h-auto w-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(2,20,38,0.65)]"
      />
      <div className="relative z-20 -mt-3 flex w-full items-center justify-between gap-2 rounded-2xl border border-[#F5B800]/60 bg-[#04213C]/85 px-3 py-2 text-[11px] shadow-xl backdrop-blur-md sm:px-4 sm:text-xs">
        <span className="truncate font-extrabold text-[#F5B800]">{portalMeta.alcalde}</span>
        <span className="shrink-0 font-semibold text-slate-200">Alcalde · La Perla</span>
      </div>
    </div>
  );
}

export function ConocemeView({ onNavigate }) {
  const { dialogRef, openStory, closeStory } = useConoceme();

  return (
    <section id="conoceme" aria-labelledby="conoceme-title" className="relative overflow-hidden bg-white text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden" data-parallax="0.14">
          <img src="/img/hero-mirador-laperla.jpg" alt="El Mirador de La Perla en la Av. Costanera frente al Océano Pacífico" fetchPriority="high" loading="eager" decoding="async" className="hero-ken-burns h-full w-full object-cover object-center" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#04213C]/90 via-[#04213C]/70 to-[#04213C]/40" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pb-20 lg:pt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p style={{ '--delay': '0ms' }} className="hero-stagger-item inline-block rounded-full bg-[#F5B800] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#04213C] shadow">{MAYOR_PROFILE.heroEyebrow}</p>
            <a href="/geovisor" target="_blank" rel="noopener noreferrer" className="m-btn hidden items-center gap-1.5 rounded-full border border-[#14B8C4]/50 bg-[#14B8C4]/20 px-4 py-1.5 text-xs font-extrabold text-white backdrop-blur-md hover:bg-[#F5B800] hover:text-[#04213C] sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-[#F5B800]" /><span>Abrir Geovisor Distrital de La Perla</span>
            </a>
          </div>
          <div className="mt-3 grid items-center gap-6 sm:grid-cols-12 md:gap-8">
            <div className="max-w-lg sm:col-span-7">
              <HeroHeadline />
              <p style={{ '--delay': '220ms' }} className="hero-stagger-item mt-3 text-sm font-medium leading-relaxed text-white/95 md:text-base lg:text-lg">{MAYOR_PROFILE.heroSubtext}</p>
              <p style={{ '--delay': '290ms' }} className="hero-stagger-item mt-2.5 text-xs leading-relaxed text-slate-200 md:text-sm">
                <strong className="text-[#F5B800]">{MAYOR_PROFILE.role} ({portalMeta.alcalde}):</strong> {MAYOR_PROFILE.heroIntro}
              </p>
              <div style={{ '--delay': '360ms' }} className="hero-stagger-item mt-5 flex flex-wrap items-center gap-2.5 md:mt-6 md:gap-3">
                <a href="#impacto" className="touch-target m-btn inline-flex items-center justify-center rounded-full bg-[#F5B800] px-5 py-3 text-xs font-extrabold text-[#04213C] shadow-xl hover:bg-[#E0A600] md:px-7 md:py-3.5 md:text-sm">Ver Obras y Mapa</a>
                <button type="button" onClick={openStory} className="touch-target m-btn inline-flex items-center justify-center rounded-full border-[1.5px] border-white bg-[#04213C]/60 px-5 py-3 text-xs font-bold text-white shadow-lg backdrop-blur-md hover:bg-[#04213C]/80 md:px-7 md:py-3.5 md:text-sm">Conoce mi Historia</button>
              </div>
            </div>
            <div className="flex justify-center sm:col-span-5 sm:justify-end">
              <MayorHeroPortrait />
            </div>
          </div>
        </div>
      </div>
      <PreviewStatsGrid />
      <StoryDialog dialogRef={dialogRef} closeStory={closeStory} />
    </section>
  );
}
