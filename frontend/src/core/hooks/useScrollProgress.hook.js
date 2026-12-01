import { useEffect, useRef } from 'react';

export function useScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    if (CSS.supports('animation-timeline', 'scroll()')) return undefined;
    const update = () => {
      const el = barRef.current;
      if (!el) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return barRef;
}
