import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { HOME_PORTADA as P } from '@rodolfo-laperla/shared';
import { HexNetwork, MaskLine } from './HomeUI.view.jsx';
import { blurReveal, EASE_ENTER } from './motionPresets.js';

function HeroCopy({ onNavigate }) {
  return (
    <div className="max-w-xl">
      <motion.p {...blurReveal(0.1)} className="home-display text-base tracking-[0.12em] text-white/90 lg:text-xl">{P.eyebrow}</motion.p>
      <h1 id="portada-titulo" className="home-display mt-5 text-[clamp(3rem,8vw,6.2rem)] leading-[0.95]">
        <MaskLine delay={0.2} className="text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)]">{P.tituloLinea1}</MaskLine>
        <MaskLine delay={0.35}><span className="home-gradient-flow">{P.tituloLinea2}</span></MaskLine>
      </h1>
      <motion.p {...blurReveal(0.55)} className="mt-6 text-lg font-medium leading-relaxed text-white/90 lg:text-xl">
        {P.bajada[0]}<br />{P.bajada[1]}
      </motion.p>
      <motion.div {...blurReveal(0.7)} className="mt-9">
        <button type="button" data-magnet="0.22" onClick={() => onNavigate('/#conoceme')} className="home-btn home-btn-glow text-lg lg:text-xl">
          {P.cta}
          <ArrowDown className="home-bounce h-5 w-5" aria-hidden="true" />
        </button>
      </motion.div>
    </div>
  );
}

export function PortadaSection({ onNavigate }) {
  const ref = useRef(null);
  // parallax-multilayer: foto, red y texto se desplazan a distinta velocidad.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const hexY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);

  return (
    <section ref={ref} id="inicio" aria-labelledby="portada-titulo" className="home-hero">
      <motion.div style={{ y: hexY }} className="absolute inset-0">
        <HexNetwork tone="dark" className="home-hex-hero" />
      </motion.div>
      <div className="home-hero-glow" aria-hidden="true" />
      {/* img-ken-burns */}
      <motion.div style={{ y: photoY }} className="home-hero-photo">
        <motion.img
          src={P.imagen} alt={P.imagenAlt} width="959" height="816" fetchPriority="high"
          initial={{ scale: 1.12, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.6, ease: EASE_ENTER }}
          className="h-full w-full object-cover object-[60%_20%]"
        />
      </motion.div>
      <motion.div style={{ y: textY }} className="relative z-10 mx-auto flex min-h-[inherit] max-w-7xl flex-col justify-center px-5 pb-16 pt-28 lg:px-8">
        <HeroCopy onNavigate={onNavigate} />
      </motion.div>
    </section>
  );
}
