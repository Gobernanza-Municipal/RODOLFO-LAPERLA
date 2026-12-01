import React, { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

export function BackToTopView() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 340);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Volver arriba"
      title="Volver arriba"
      className={`touch-target m-btn fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#F5B800]/60 bg-[#04213C] text-[#F5B800] shadow-2xl transition-all duration-300 hover:bg-[#F5B800] hover:text-[#04213C] lg:bottom-6 lg:right-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ChevronUp className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
    </button>
  );
}
