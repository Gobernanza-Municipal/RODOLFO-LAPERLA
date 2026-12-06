import React, { useEffect, useState } from 'react';
import { Anchor, BarChart3, Layers, MapPin, MessageCircle } from 'lucide-react';
import { ShareLinkButtonView } from './ShareLinkButton.view.jsx';

const NAV_ITEMS = [
  { id: 'conoceme', href: '/#conoceme', label: 'Conóceme', isPage: false },
  { id: 'impacto', href: '/#servicios', label: 'Impacto', isPage: false },
  { id: 'geovisor', href: '/geovisor', label: 'Geovisor', isPage: true },
  { id: 'infografias', href: '/infografias', label: 'Diagramas e Infografías', isPage: true },
  { id: 'legado', href: '/legado', label: 'Legado y Obras', isPage: true },
  { id: 'galeria', href: '/#galeria', label: 'Galería', isPage: false },
  { id: 'medios', href: '/#medios', label: 'Blog', isPage: false }
];

const MOBILE_NAV = [
  { id: 'home', href: '/', label: 'Inicio', Icon: Anchor },
  { id: 'geovisor', href: '/geovisor', label: 'Geovisor', Icon: MapPin },
  { id: 'infografias', href: '/infografias', label: 'Diagramas', Icon: BarChart3 },
  { id: 'legado', href: '/legado', label: 'Legado', Icon: Layers },
  { id: 'hablemos', href: '/#contacto', label: 'Hablemos', Icon: MessageCircle }
];

function DesktopNavLinks({ pathname, onNavigate }) {
  return (
    <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
      {NAV_ITEMS.map((item) => {
        const isActive = item.isPage && pathname === item.href;
        const isGeovisor = item.id === 'geovisor';
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => (item.href === '/geovisor' ? window.open('/geovisor', '_blank', 'noopener,noreferrer') : onNavigate(item.href))}
            aria-current={isActive ? 'page' : undefined}
            className={`m-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
              isActive
                ? 'bg-[#F5B800] text-[#04213C] shadow ring-2 ring-white/40'
                : isGeovisor
                  ? 'border border-[#14B8C4]/60 bg-[#14B8C4]/20 text-[#7DD3FC] hover:bg-[#14B8C4] hover:text-[#04213C]'
                  : 'text-slate-200 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isGeovisor && <MapPin className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{item.label}</span>
          </button>
        );
      })}
      <button type="button" onClick={() => onNavigate('/#contacto')} className="m-btn ml-1 inline-flex min-h-[38px] items-center rounded-full bg-[#F5B800] px-4 py-1.5 text-xs font-extrabold text-[#04213C] hover:bg-[#E0A600]">
        Hablemos
      </button>
      <div className="ml-1.5"><ShareLinkButtonView label="Compartir" variant="ghost" /></div>
    </nav>
  );
}

function MobileBottomNav({ pathname, onNavigate }) {
  return (
    <nav aria-label="Navegación rápida móvil" className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-white/15 bg-[#04213C]/95 px-2 py-1 backdrop-blur-md lg:hidden">
      {MOBILE_NAV.map(({ id, href, label, Icon }) => {
        const isActive = (href === '/' && pathname === '/') || (href !== '/' && pathname === href);
        return (
          <button key={id} type="button" onClick={() => (href === '/geovisor' ? window.open('/geovisor', '_blank', 'noopener,noreferrer') : onNavigate(href))} className={`touch-target flex flex-col items-center justify-center rounded-xl px-2 text-[11px] font-semibold transition-colors ${isActive ? 'text-[#F5B800]' : 'text-slate-200 hover:text-[#F5B800]'}`}>
            <Icon className={`h-5 w-5 transition-transform ${isActive ? 'scale-110' : ''}`} aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export function NavbarView({ pathname = '/', onNavigate }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`sticky top-0 z-40 border-b transition-all duration-300 backdrop-blur-md ${scrolled ? 'border-white/15 bg-[#04213C]/95 shadow-xl' : 'border-white/10 bg-[#04213C]/90'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
          <button type="button" onClick={() => onNavigate('/')} className="group flex items-center gap-3 text-left text-white">
            <img src="/favicon.svg" alt="Emblema Municipalidad de La Perla" className="h-10 w-10 rounded-xl transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-none">
              <span className="block text-[11px] font-semibold tracking-wide text-slate-200">Rodolfo Adrianzén</span>
              <span className="mt-0.5 block text-lg font-extrabold tracking-tight text-white">La Perla · Callao</span>
            </div>
          </button>
          <DesktopNavLinks pathname={pathname} onNavigate={onNavigate} />
          <div className="flex items-center gap-2 lg:hidden">
            <a href="/geovisor" target="_blank" rel="noopener noreferrer" className="m-btn inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#14B8C4] px-3 py-1.5 text-xs font-extrabold text-[#04213C]">
              <MapPin className="h-3.5 w-3.5" /><span>Geovisor</span>
            </a>
            <ShareLinkButtonView label="Compartir" variant="gold" />
          </div>
        </div>
      </header>
      <MobileBottomNav pathname={pathname} onNavigate={onNavigate} />
    </>
  );
}
