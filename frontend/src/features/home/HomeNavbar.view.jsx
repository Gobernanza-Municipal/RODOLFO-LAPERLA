import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { HOME_NAV, HOME_PORTADA } from '@rodolfo-laperla/shared';

const IDS = HOME_NAV.map((n) => n.id);

function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return scrolled;
}

function DesktopLinks({ active, go }) {
  return (
    <nav aria-label="Secciones" className="hidden items-center gap-1 lg:flex">
      {HOME_NAV.map((item) => (
        <button key={item.id} type="button" onClick={() => go(item.id)} aria-current={active === item.id ? 'true' : undefined} className="home-nav-link">
          {item.label}
          {active === item.id && <motion.span layoutId="home-nav-dot" className="home-nav-underline" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
        </button>
      ))}
    </nav>
  );
}

function MobileMenu({ open, go }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="home-menu-movil"
          aria-label="Secciones"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden border-t border-cyan-300/20 bg-[#041a3a]/95 backdrop-blur-md lg:hidden"
        >
          <ul className="flex flex-col px-5 py-3">
            {HOME_NAV.map((item, i) => (
              <motion.li key={item.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0, transition: { delay: 0.04 * i } }}>
                <button type="button" onClick={() => go(item.id)} className="w-full py-3 text-left text-lg font-semibold text-white">{item.label}</button>
              </motion.li>
            ))}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

export function HomeNavbar({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const active = useActiveSection(IDS);
  const go = (id) => { setOpen(false); onNavigate(`/#${id}`); };

  return (
    <header className={`home-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 lg:h-[72px] lg:px-8">
        <button type="button" onClick={() => onNavigate('/')} className="home-display text-lg tracking-wide text-white lg:text-2xl">
          {HOME_PORTADA.marca}
        </button>
        <DesktopLinks active={active} go={go} />
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="home-menu-movil" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} className="home-icon-btn !text-white lg:hidden">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      <MobileMenu open={open} go={go} />
    </header>
  );
}
