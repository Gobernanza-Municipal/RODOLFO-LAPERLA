import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { HOME_OBRAS as O } from '@rodolfo-laperla/shared';
import { HomeDrawer, MaskLine } from './HomeUI.view.jsx';
import { blurReveal, slideIn } from './motionPresets.js';

const SPRING = { type: 'spring', stiffness: 380, damping: 32 };

function FichaObra({ obra }) {
  return (
    <div className="space-y-5 text-[#23455a]">
      <p className="text-lg leading-relaxed">{obra.descripcion}</p>
      <ul className="flex flex-wrap gap-2">
        {obra.datos.map((d) => (
          <li key={d} className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm font-semibold text-[#0b4a5c]">{d}</li>
        ))}
      </ul>
      <a href={obra.fuente} target="_blank" rel="noopener noreferrer" className="home-btn home-btn-dark w-full justify-center">
        {obra.fuenteLabel} <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
      <p className="text-sm italic text-slate-500">Mapa: {O.rotulo.toLowerCase()}. Los tramos georreferenciados se cargarán más adelante.</p>
    </div>
  );
}

// Maqueta 3D con marcadores pulsables sobre los pines del diseño.
function MapaFigure({ selected, onSelect }) {
  return (
    <motion.figure {...slideIn('left')} className="home-map-figure">
      <img src={O.imagen} alt={O.imagenAlt} width="1085" height="730" loading="lazy" className="block w-full" />
      <span className="home-map-label">{O.etiquetaMapa}</span>
      {O.obras.map((obra) => (
        <button
          key={obra.id}
          type="button"
          onClick={() => onSelect(obra.id)}
          aria-label={`Seleccionar ${obra.nombre} en el mapa`}
          aria-pressed={selected === obra.id}
          className={`home-map-hotspot ${selected === obra.id ? 'is-active' : ''}`}
          style={{ left: `${obra.marcador.x}%`, top: `${obra.marcador.y}%` }}
        />
      ))}
      <figcaption className="absolute bottom-2 right-3 rounded-md bg-white/80 px-2 py-0.5 text-xs italic text-slate-600">{O.rotulo}</figcaption>
    </motion.figure>
  );
}

// La obra seleccionada se expande con layout animation (layoutId compartido).
function ObrasLista({ selected, onSelect, onFicha }) {
  return (
    <motion.ol {...slideIn('right', 0.1)} className="home-obras-panel">
      {O.obras.map((obra) => {
        const active = selected === obra.id;
        return (
          <motion.li key={obra.id} layout transition={SPRING} className={`home-obra-card ${active ? 'is-active' : ''}`}>
            {active && <motion.span layoutId="obra-activa" className="home-obra-card-bg" transition={SPRING} />}
            <button type="button" onClick={() => onSelect(obra.id)} aria-pressed={active} className="relative flex w-full items-center gap-4 text-left">
              <span className="home-obra-num">{obra.id}</span>
              <span>
                <span className="home-display block text-2xl text-[#0b3a52] lg:text-[1.7rem]">{obra.nombre}</span>
                <span className="block text-lg text-[#23455a]">{obra.resumen}</span>
              </span>
            </button>
            {active && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="relative mt-4">
                <button type="button" onClick={() => onFicha(obra)} className="home-btn home-btn-dark w-full justify-center text-lg">
                  Ver ficha de la obra <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </motion.li>
        );
      })}
    </motion.ol>
  );
}

export function ObrasMapaSection({ selected, onSelect }) {
  const [ficha, setFicha] = useState(null);
  return (
    <section id="obras-mapa" aria-labelledby="obras-titulo" className="home-light home-light-alt relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <header className="border-l-[6px] border-cyan-400 pl-5">
          <h2 id="obras-titulo" className="home-display text-[clamp(2.6rem,6.5vw,5rem)] leading-none text-[#0b3a52]">
            <MaskLine>{O.titulo}</MaskLine>
          </h2>
          <motion.p {...blurReveal(0.15)} className="mt-3 text-[clamp(1.2rem,2.4vw,2rem)] text-[#1f3f54]">{O.subtitulo}</motion.p>
        </header>
        <motion.p {...blurReveal(0.25)} className="mt-3 text-base text-[#2b5870]">{O.intro}</motion.p>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.55fr_1fr]">
          <MapaFigure selected={selected} onSelect={onSelect} />
          <ObrasLista selected={selected} onSelect={onSelect} onFicha={setFicha} />
        </div>
      </div>
      <HomeDrawer open={Boolean(ficha)} onClose={() => setFicha(null)} title={ficha?.nombre || ''}>
        {ficha && <FichaObra obra={ficha} />}
      </HomeDrawer>
    </section>
  );
}
