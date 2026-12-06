import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Cog, HardHat, ShieldCheck, Users, X } from 'lucide-react';
import { GALERIA_PHOTOS, HOME_GALERIA as G } from '@rodolfo-laperla/shared';
import { HexNetwork, HomeDrawer, IrisFigure, MaskLine } from './HomeUI.view.jsx';
import { blurReveal } from './motionPresets.js';

const ICONS = { hardhat: HardHat, cog: Cog, shieldcheck: ShieldCheck, users: Users };
const TODAS = 'todas';
const TABS = [{ id: TODAS, label: 'Todas' }, ...G.filtros];
const FOTOS = GALERIA_PHOTOS.map((p) => ({ ...p, filtro: G.albumFiltro[p.album] || 'obras' }));

function FiltroTabs({ filtro, setFiltro }) {
  return (
    <div role="tablist" aria-label="Filtrar fotos" className="flex flex-wrap gap-2">
      {TABS.map((t) => (
        <button key={t.id} type="button" role="tab" aria-selected={filtro === t.id} onClick={() => setFiltro(t.id)} className="home-filter-tab">
          {filtro === t.id && <motion.span layoutId="filtro-activo" className="home-filter-tab-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          <span className="relative">{t.label}</span>
        </button>
      ))}
    </div>
  );
}

function FotoZoom({ foto, onClose }) {
  return (
    <AnimatePresence>
      {foto && (
        <motion.div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#041a3a]/85 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <figure className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <motion.img layoutId={`foto-${foto.slug}`} src={foto.image} alt={foto.alt} className="max-h-[78dvh] w-full rounded-2xl object-contain" />
            <figcaption className="mt-3 text-center text-white">{foto.title} · {foto.location}</figcaption>
            <button type="button" onClick={onClose} aria-label="Cerrar foto" className="home-icon-btn absolute right-3 top-3 bg-white"><X className="h-5 w-5" /></button>
          </figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// filterable-gallery: reacomodo fluido con layout + AnimatePresence popLayout.
function Album({ filtro, setFiltro }) {
  const [zoom, setZoom] = useState(null);
  const visibles = useMemo(() => FOTOS.filter((f) => filtro === TODAS || f.filtro === filtro), [filtro]);
  return (
    <div>
      <FiltroTabs filtro={filtro} setFiltro={setFiltro} />
      <motion.ul layout className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibles.map((f) => (
            <motion.li key={f.slug} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ type: 'spring', stiffness: 320, damping: 28 }}>
              <button type="button" onClick={() => setZoom(f)} className="group block w-full overflow-hidden rounded-2xl bg-sky-50 text-left ring-1 ring-sky-100">
                <motion.img layoutId={`foto-${f.slug}`} src={f.image} alt={f.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="block px-3 py-2 text-sm font-semibold text-[#0b3a52]">{f.title}</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {visibles.length === 0 && (
        <p className="mt-6 rounded-2xl border border-dashed border-sky-300 bg-sky-50 p-6 text-center text-[#2b5870]">Pronto publicaremos las fotos de esta categoría.</p>
      )}
      <FotoZoom foto={zoom} onClose={() => setZoom(null)} />
    </div>
  );
}

function GaleriaIntro({ onOpen }) {
  return (
    <div className="relative z-10">
      <motion.span {...blurReveal(0)} className="inline-block rounded-full bg-cyan-200/80 px-5 py-1.5 text-xl font-bold text-[#0b3a52]">{G.eyebrow}</motion.span>
      <h2 id="galeria-titulo" className="home-display mt-5 text-[clamp(3rem,7vw,5.8rem)] leading-[0.95] text-[#0b3a52]">
        <MaskLine>{G.tituloLinea1}</MaskLine>
        <MaskLine delay={0.12}>{G.tituloLinea2}</MaskLine>
      </h2>
      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} className="mt-6 block h-1 w-24 origin-left rounded bg-cyan-400" aria-hidden="true" />
      <motion.p {...blurReveal(0.3)} className="mt-5 max-w-md text-xl leading-relaxed text-[#1f3f54] lg:text-2xl">{G.intro}</motion.p>
      <motion.div {...blurReveal(0.45)} className="mt-8">
        <button type="button" data-magnet="0.2" onClick={() => onOpen(TODAS)} className="home-btn text-xl">
          {G.cta} <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </motion.div>
    </div>
  );
}

export function GaleriaSection() {
  const [abierta, setAbierta] = useState(false);
  const [filtro, setFiltro] = useState(TODAS);
  const abrir = (f) => { setFiltro(f); setAbierta(true); };

  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="home-light relative overflow-hidden">
      <HexNetwork className="home-hex-corner-left" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pt-16">
        <GaleriaIntro onOpen={abrir} />
        <IrisFigure className="home-fade-left relative lg:-ml-16">
          <img src={G.imagen} alt={G.imagenAlt} width="979" height="660" loading="lazy" className="w-full" />
          <figcaption className="absolute bottom-4 right-4 rounded-md bg-[#0b2a40]/55 px-3 py-1 text-sm italic text-white backdrop-blur-sm">{G.pie}</figcaption>
        </IrisFigure>
      </div>
      <ul className="relative mx-auto mt-6 grid max-w-6xl grid-cols-2 gap-y-2 px-5 pb-16 md:grid-cols-4 md:divide-x md:divide-sky-300/70">
        {G.filtros.map((f, i) => {
          const Icon = ICONS[f.icon];
          return (
            <motion.li key={f.id} {...blurReveal(0.08 * i)} className="flex justify-center">
              <button type="button" onClick={() => abrir(f.id)} className="home-gallery-chip"><Icon className="h-7 w-7" aria-hidden="true" /> {f.label}</button>
            </motion.li>
          );
        })}
      </ul>
      <HomeDrawer open={abierta} onClose={() => setAbierta(false)} title="Álbum · Rodolfo en acción" wide>
        <Album filtro={filtro} setFiltro={setFiltro} />
      </HomeDrawer>
    </section>
  );
}
