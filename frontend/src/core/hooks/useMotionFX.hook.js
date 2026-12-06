import { useEffect } from 'react';

function bindMagneticElements() {
  const nodes = document.querySelectorAll('[data-magnet]');
  const cleanups = [];
  nodes.forEach((el) => {
    const strength = Number(el.dataset.magnet) || 0.24;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * strength;
      const dy = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    };
    const onLeave = () => { el.style.transform = ''; };
    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    });
  });
  return cleanups;
}

function bindTiltCards() {
  const cards = document.querySelectorAll('[data-tilt-card]');
  const cleanups = [];
  cards.forEach((card) => {
    let raf = 0;
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = card.getBoundingClientRect();
        const rx = (((e.clientY - r.top) / r.height) - 0.5) * -3.2;
        const ry = (((e.clientX - r.left) / r.width) - 0.5) * 3.2;
        card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -3px, 0)`;
      });
    };
    const onLeave = () => { card.style.transform = ''; };
    card.addEventListener('pointermove', onMove, { passive: true });
    card.addEventListener('pointerleave', onLeave, { passive: true });
    cleanups.push(() => {
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    });
  });
  return cleanups;
}

function bindScrollParallax() {
  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = window.innerHeight || 800;
    const nodes = document.querySelectorAll('[data-parallax]');
    nodes.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const speed = Number(el.dataset.parallax) || 0.14;
      const centerOffset = (rect.top + rect.height / 2) - vh / 2;
      const shift = Math.max(-52, Math.min(52, -centerOffset * speed));
      const progress = Math.max(0, Math.min(1, 1 - Math.abs(centerOffset) / (vh * 0.9)));
      const scale = 1.03 + progress * 0.035;
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    });
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
  return () => {
    if (raf) cancelAnimationFrame(raf);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}

export function useMotionFX(routeKey) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const stopParallax = bindScrollParallax();
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const c1 = finePointer ? bindMagneticElements() : [];
    const c2 = finePointer ? bindTiltCards() : [];
    return () => {
      stopParallax();
      c1.forEach((fn) => fn());
      c2.forEach((fn) => fn());
    };
  }, [routeKey]);
}
