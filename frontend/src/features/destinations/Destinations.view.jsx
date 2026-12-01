import React from 'react';
import { ArrowUpRight, MapPin, BarChart3, Layers } from 'lucide-react';
import { Reveal } from '../../components/Reveal.view.jsx';
import { PhotoBackdrop } from '../../components/PhotoBackdrop.view.jsx';

const DESTINATIONS = [
  { id: 'dest-geovisor', title: 'Geovisor Distrital', subtitle: 'Mapa interactivo, 4 sectores y lugares de interés de La Perla', badge: 'EXPLORAR MAPA', href: '/geovisor', image: '/img/hero-mirador-laperla.jpg', Icon: MapPin },
  { id: 'dest-infografias', title: 'Infografías y Diagramas', subtitle: 'Gráficos anuales 2023–2026, distribución por sectores y láminas', badge: 'VER DIAGRAMAS', href: '/infografias', image: '/img/veterinaria-laperla.jpg', Icon: BarChart3 },
  { id: 'dest-legado', title: 'Legado y Antes / Ahora', subtitle: 'Comparador interactivo de obras, tarjetas apilables y trayectoria', badge: 'COMPARAR OBRAS', href: '/legado', image: '/img/parque-batifora-laperla.jpg', Icon: Layers }
];

function DestinationCard({ item, onNavigate }) {
  const Icon = item.Icon;
  return (
    <button
      type="button"
      data-tilt-card
      onClick={() => (item.href === '/geovisor' ? window.open('/geovisor', '_blank', 'noopener,noreferrer') : onNavigate(item.href))}
      aria-label={item.title}
      className="gpu-card group relative block aspect-[4/4.3] w-full overflow-hidden rounded-3xl border border-[#04213C]/10 bg-[#04213C] text-left shadow-xl"
    >
      <img src={item.image} alt={item.title} loading="lazy" className="img-zoom absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#04213C] via-[#04213C]/45 to-transparent transition group-hover:via-[#04213C]/30" />
      <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-[#F5B800] px-3.5 py-1 text-[11px] font-extrabold text-[#04213C] shadow">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" /><span>{item.badge}</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
        <div>
          <h3 className="text-2xl font-extrabold leading-tight">{item.title}</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{item.subtitle}</p>
        </div>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-[#04213C] shadow-lg transition duration-300 group-hover:scale-110 group-hover:bg-[#F5B800]">
          <ArrowUpRight className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

export function DestinationsView({ onNavigate }) {
  return (
    <section id="explora-laperla" aria-labelledby="dest-title" className="below-fold-section relative overflow-hidden bg-[#FAF7F2] py-16 text-[#04213C]">
      <PhotoBackdrop src="/img/fondos/fondo-ciclovia-costa-verde.jpg" tone="light" parallaxSpeed={0.12} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0D5E8C]">Plataformas Interactivas</p>
            <h2 id="dest-title" className="mt-1 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Conoce <span className="text-[#0D5E8C]">La Perla a fondo</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Ingresa a nuestras páginas especializadas para explorar el Geovisor cartográfico, los diagramas estadísticos y el comparador de obras.
          </p>
        </Reveal>
        <ul className="grid gap-6 md:grid-cols-3">
          {DESTINATIONS.map((d, i) => (
            <li key={d.id}>
              <Reveal variant={i === 0 ? 'left' : i === 2 ? 'right' : 'up'} delay={i * 90}>
                <DestinationCard item={d} onNavigate={onNavigate} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
