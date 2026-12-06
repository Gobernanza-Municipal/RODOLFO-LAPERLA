import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Cctv, ClipboardPlus, ExternalLink, MapPin, Shield, Siren, Trash2, Trees } from 'lucide-react';
import { HOME_IMPACTO as I } from '@rodolfo-laperla/shared';
import { AnimatedCounter, HexNetwork, HomeDrawer, MaskLine } from './HomeUI.view.jsx';
import { bentoGrid, bentoTile, blurReveal, scrollZoom } from './motionPresets.js';

const ICONS = { shield: Shield, cctv: Cctv, trash: Trash2, trees: Trees, clipboard: ClipboardPlus, siren: Siren };

function FichaServicio({ servicio }) {
  const Icon = ICONS[servicio.icon];
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <span className="home-icon-tile"><Icon className="h-8 w-8" aria-hidden="true" /></span>
        <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">Corte: {I.corte}</p>
      </div>
      {servicio.cifras.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {servicio.cifras.map((c) => (
            <div key={c.unidad} className="rounded-2xl border border-sky-100 bg-gradient-to-br from-[#e9f8fe] to-white p-4">
              <AnimatedCounter to={c.valor} className="home-display block text-4xl text-[#0b3a52]" />
              <span className="mt-1 block text-sm font-semibold text-[#2b5870]">{c.unidad}</span>
            </div>
          ))}
        </div>
      )}
      <p className="text-lg leading-relaxed text-[#23455a]">{servicio.detalle}</p>
      <a href={I.fuente} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 underline-offset-4 hover:underline">
        Fuente: {I.fuenteLabel} <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}

function Destacada({ onVerObra }) {
  const d = I.destacada;
  return (
    <>
      {/* scroll-zoom-reveal sobre la ilustración del bulevar */}
      <motion.figure {...scrollZoom} className="relative mx-auto mt-8 max-w-5xl">
        <img src={d.imagen} alt={d.imagenAlt} width="1410" height="440" loading="lazy" className="home-fade-edges w-full" />
        <span className="home-pin-pulse" style={{ left: '49.8%', top: '81.5%' }} aria-hidden="true" />
      </motion.figure>
      <motion.div {...blurReveal(0.1)} className="mx-auto mt-6 flex max-w-4xl flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-center">
        <div className="border-l-4 border-cyan-400 pl-4">
          <p className="home-display text-3xl text-[#0b3a52]">{d.nombre}</p>
          <p className="mt-1 text-lg text-[#23455a]">{d.ubicacion}</p>
          <p className="mt-1 text-sm italic text-slate-500">{d.rotulo}</p>
        </div>
        <span className="hidden h-14 w-px bg-sky-300 sm:block" aria-hidden="true" />
        <button type="button" data-magnet="0.2" onClick={() => onVerObra(d.obraId)} className="home-btn text-lg">
          <MapPin className="h-5 w-5" aria-hidden="true" /> Ver obra en el mapa <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </motion.div>
    </>
  );
}

// bento-stagger-reveal + fx-border-beam al pasar el mouse
function ServiciosGrid({ onOpen }) {
  return (
    <>
      <div className="mt-16 flex items-center gap-6">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-400" aria-hidden="true" />
        <h3 className="home-display text-center text-[clamp(1.7rem,3.4vw,2.6rem)] text-[#0b3a52]">{I.serviciosTitulo}</h3>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-400" aria-hidden="true" />
      </div>
      <p className="mt-2 text-center text-sm text-slate-500">Cada tarjeta abre su ficha · Cifras {I.corte}</p>
      <motion.ul variants={bentoGrid} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {I.servicios.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <motion.li key={s.id} variants={bentoTile}>
              <button type="button" onClick={() => onOpen(s)} data-tilt-card className="home-service-card group">
                <Icon className="h-10 w-10 shrink-0 text-cyan-500 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span className="home-display flex-1 text-left text-xl text-[#0b3a52]">{s.nombre}</span>
                <ArrowRight className="h-5 w-5 -translate-x-2 text-cyan-600 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
              </button>
            </motion.li>
          );
        })}
      </motion.ul>
    </>
  );
}

export function ImpactoSection({ onVerObra }) {
  const [abierto, setAbierto] = useState(null);
  return (
    <section id="servicios" aria-labelledby="impacto-titulo" className="home-light relative overflow-hidden">
      <HexNetwork className="home-hex-corner-left" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <header className="text-center">
          <h2 id="impacto-titulo" className="home-display text-[clamp(2.6rem,6vw,4.6rem)] leading-none text-[#0b3a52]">
            <MaskLine>{I.titulo}</MaskLine>
          </h2>
          <motion.p {...blurReveal(0.15)} className="mt-3 text-[clamp(1.3rem,2.6vw,2.1rem)] text-[#0f3d56]">{I.subtitulo}</motion.p>
          <motion.p {...blurReveal(0.25)} className="mx-auto mt-4 max-w-2xl text-lg text-[#2b5870]">{I.intro}</motion.p>
        </header>
        <Destacada onVerObra={onVerObra} />
        <ServiciosGrid onOpen={setAbierto} />
      </div>
      <HomeDrawer open={Boolean(abierto)} onClose={() => setAbierto(null)} title={abierto?.nombre || ''}>
        {abierto && <FichaServicio servicio={abierto} />}
      </HomeDrawer>
    </section>
  );
}
