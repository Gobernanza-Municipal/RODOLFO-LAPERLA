import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FileText, MonitorPlay } from 'lucide-react';
import { HOME_MEDIOS as M } from '@rodolfo-laperla/shared';
import { HexNetwork, MaskLine } from './HomeUI.view.jsx';
import { blurReveal, kenBurns, rotateRise } from './motionPresets.js';

const ICONS = { video: MonitorPlay, note: FileText };

function MediaCard({ item }) {
  const Icon = ICONS[item.icon];
  return (
    <article data-tilt-card className="home-media-card">
      <Icon className="h-14 w-14 shrink-0 text-[#0e5a6e] sm:h-16 sm:w-16" strokeWidth={1.6} aria-hidden="true" />
      <span className="hidden h-20 w-px bg-sky-200 sm:block" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="home-display text-xl text-[#0b4a5c] lg:text-2xl">{item.tipo}</p>
        <h3 className="mt-0.5 text-lg font-semibold text-[#1f3f54]">{item.titulo}</h3>
        <p className="mt-1 text-sm text-[#2b5870]">{item.medio} · {item.fecha}</p>
      </div>
      <a href={item.href} target="_blank" rel="noopener noreferrer" className="home-btn home-btn-dark shrink-0 text-base">
        {item.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </article>
  );
}

export function MediosSection() {
  return (
    <section id="medios" aria-labelledby="medios-titulo" className="home-light relative overflow-hidden">
      <HexNetwork className="home-hex-corner-left" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr]">
          <div className="relative z-10">
            <h2 id="medios-titulo" className="home-display text-[clamp(2.6rem,6vw,4.9rem)] leading-[0.95] lg:whitespace-nowrap text-[#0b3a52]">
              <MaskLine>Entrevistas y</MaskLine>
              <MaskLine delay={0.12}>medios</MaskLine>
            </h2>
            <motion.p {...blurReveal(0.25)} className="mt-5 max-w-lg text-xl leading-relaxed text-[#1f3f54] lg:text-2xl">{M.intro}</motion.p>
          </div>
          <figure className="relative lg:-ml-16">
            <div className="home-fade-left overflow-hidden rounded-3xl">
              <motion.img {...kenBurns} src={M.imagen} alt={M.imagenAlt} width="809" height="590" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-2 text-right text-sm italic text-[#1f3f54]">{M.pie}</figcaption>
          </figure>
        </div>

        <ul className="mt-10 grid gap-5 lg:grid-cols-2">
          {M.items.map((item, i) => (
            <motion.li key={item.id} {...rotateRise(i * 0.12)}>
              <MediaCard item={item} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
