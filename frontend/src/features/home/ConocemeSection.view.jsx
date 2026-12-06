import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { HOME_CONOCEME as C, MAYOR_PROFILE } from '@rodolfo-laperla/shared';
import { HexNetwork, HomeDrawer, IrisFigure, MaskLine } from './HomeUI.view.jsx';
import { blurReveal } from './motionPresets.js';

function Biografia() {
  return (
    <div className="space-y-6 text-[#23455a]">
      <p className="text-lg leading-relaxed">{C.texto}</p>
      {MAYOR_PROFILE.storySections.map((s) => (
        <section key={s.id}>
          <h3 className="home-display text-lg text-[#0b3a52]">{s.title}</h3>
          <p className="mt-2 leading-relaxed">{s.body}</p>
        </section>
      ))}
      <a href={C.fichaOficial} target="_blank" rel="noopener noreferrer" className="home-btn home-btn-dark w-full justify-center">
        Ver ficha oficial en gob.pe <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}

export function ConocemeSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="conoceme" aria-labelledby="conoceme-titulo" className="home-light relative overflow-hidden">
      <HexNetwork className="home-hex-corner-right" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:px-8 lg:py-0">
        <IrisFigure className="home-fade-right relative mx-auto aspect-[845/900] w-full max-w-[560px] lg:max-w-none lg:self-end">
          <img src={C.imagen} alt={C.imagenAlt} width="845" height="900" loading="lazy" className="h-full w-full object-cover" />
        </IrisFigure>

        <div className="lg:py-24">
          <h2 id="conoceme-titulo" className="home-display text-[clamp(3rem,7vw,5.6rem)] leading-none text-[#123a55]">
            <MaskLine>{C.titulo}</MaskLine>
          </h2>
          <motion.p {...blurReveal(0.15)} className="home-display mt-4 text-[clamp(1.6rem,3vw,2.4rem)] text-[#123a55]">{C.subtitulo}</motion.p>
          <motion.p {...blurReveal(0.3)} className="mt-5 max-w-xl text-xl leading-relaxed text-[#1f3f54] lg:text-2xl">{C.texto}</motion.p>
          <motion.div {...blurReveal(0.45)} className="mt-8">
            <button type="button" data-magnet="0.2" onClick={() => setOpen(true)} className="home-btn text-lg">
              {C.cta} <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </div>

      <HomeDrawer open={open} onClose={() => setOpen(false)} title={C.subtitulo}>
        <Biografia />
      </HomeDrawer>
    </section>
  );
}
