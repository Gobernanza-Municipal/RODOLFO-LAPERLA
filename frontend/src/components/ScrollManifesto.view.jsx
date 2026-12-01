import React, { useEffect, useRef } from 'react';
import { MANIFESTO_TEXT } from '@rodolfo-laperla/shared';
import { DotRosette } from './DotDecorations.view.jsx';
import { Reveal } from './Reveal.view.jsx';

function useManifestoScroll(containerRef) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === 'undefined') return undefined;
    const spans = [...el.querySelectorAll('.mf-word')];
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      spans.forEach((s) => { s.style.opacity = '1'; });
      return undefined;
    }
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 800;
      const startY = vh * 0.88;
      const spanY = Math.max(1, startY - vh * 0.24);
      const progress = Math.max(0, Math.min(1, (startY - el.getBoundingClientRect().top) / spanY));
      const head = progress * (spans.length + 3);
      spans.forEach((s, i) => {
        const t = Math.max(0, Math.min(1, (head - i) / 3));
        s.style.opacity = (0.24 + t * 0.76).toFixed(2);
        s.style.color = t > 0.7 ? '#F5B800' : '#FFFFFF';
      });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [containerRef]);
}

export function ScrollManifestoView() {
  const containerRef = useRef(null);
  const words = MANIFESTO_TEXT.split(/\s+/);
  useManifestoScroll(containerRef);

  return (
    <section aria-label="Manifiesto de gestión municipal" className="relative overflow-hidden bg-[#04213C] py-14 text-white">
      <DotRosette className="pointer-events-none absolute -right-8 top-4 z-10 opacity-20" />
      <Reveal variant="blur" className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#14B8C4]">Manifiesto de Gestión · La Perla 2023–2026</p>
        <p ref={containerRef} className="mt-5 text-xl font-extrabold leading-relaxed tracking-tight sm:text-3xl lg:text-4xl">
          {words.map((w, idx) => (
            <React.Fragment key={`${w}-${idx}`}>
              <span className="mf-word transition-colors duration-150" style={{ opacity: 0.25 }}>{w}</span>{' '}
            </React.Fragment>
          ))}
        </p>
      </Reveal>
    </section>
  );
}
