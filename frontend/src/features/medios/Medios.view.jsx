import React from 'react';
import { Anchor, ArrowRight, ChevronLeft, ChevronRight, Clock, Compass, Images, Lock, MapPin, MessageCircle, Play, Wifi, X } from 'lucide-react';
import { calculateReadingTime } from '@rodolfo-laperla/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { PhotoBackdrop } from '../../components/PhotoBackdrop.view.jsx';
import { useMedios } from './useMedios.hook.js';

function SideCard({ item, onOpen }) {
  return (
    <article className="animate-panel-enter gpu-card group hidden w-full max-w-[320px] overflow-hidden rounded-[1.5rem] bg-white shadow-[0_18px_40px_-15px_rgba(4,33,60,0.18)] lg:block">
      <div className="m-zoom overflow-hidden">
        <img src={item.image} alt={item.title} loading="lazy" className="img-zoom aspect-[16/10] w-full object-cover" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-extrabold leading-tight text-[#081F3F]">{item.title}</h3>
        <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-[#1E3A5F]">
          <span aria-hidden="true" className="inline-block h-4 w-[3px] rounded-full bg-[#F5B800]" />
          <span>{item.category}</span>
        </p>
        <button type="button" onClick={() => onOpen(item)} className="touch-target m-btn mt-4 inline-flex items-center gap-2 rounded-full bg-[#F5B800] px-5 py-2 text-xs font-extrabold text-[#04213C] hover:bg-[#E0A600]">
          <span>{item.ctaLabel}</span>
          <ArrowRight className="m-arrow-icon h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function PhoneBottomBar() {
  return (
    <>
      <div className="grid grid-cols-5 border-t border-white/10 bg-[#0D2944] px-2 py-1.5 text-center text-[8.5px] font-semibold text-[#D0DCE8]">
        <span className="flex flex-col items-center gap-0.5"><Anchor className="h-3.5 w-3.5" /><span>Inicio</span></span>
        <span className="flex flex-col items-center gap-0.5"><Compass className="h-3.5 w-3.5" /><span>Impacto</span></span>
        <span className="flex flex-col items-center gap-0.5 text-[#F5B800]"><MapPin className="h-3.5 w-3.5" /><span>Mapa</span></span>
        <span className="flex flex-col items-center gap-0.5"><Images className="h-3.5 w-3.5" /><span>Galería</span></span>
        <span className="flex flex-col items-center gap-0.5"><MessageCircle className="h-3.5 w-3.5" /><span>Hablemos</span></span>
      </div>
      <div className="flex flex-col items-center bg-[#181B20] pb-2 pt-1 text-[9px] text-slate-300">
        <div className="flex items-center gap-1"><Lock className="h-2.5 w-2.5" /><span>munilaperla.gob.pe</span></div>
      </div>
    </>
  );
}

function PhoneMockup({ centerItem, onOpen }) {
  return (
    <div className="relative mx-auto w-full max-w-[310px] select-none">
      <div className="relative overflow-hidden rounded-[3.2rem] border-[3.5px] border-[#AFA8BA] bg-[#0B0D13] p-[10px] shadow-[0_28px_60px_-12px_rgba(4,33,60,0.65)]">
        <div className="relative flex h-[540px] flex-col overflow-hidden rounded-[2.6rem] bg-[#07223B] text-white">
          <div className="flex items-center justify-between bg-[#07223B] px-5 pb-2 pt-3 text-[11px] font-bold">
            <span>23:26</span>
            <div className="flex h-5 w-22 items-center justify-end rounded-full bg-black px-2.5 ring-1 ring-white/10"><span className="h-2 w-2 rounded-full bg-[#121D38]" /></div>
            <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <div className="border-b border-white/10 bg-[#0F2C48] px-3.5 py-2">
            <div className="flex items-center gap-2.5">
              <img src="/favicon.svg" alt="" className="h-6 w-6 rounded-md" />
              <div className="leading-tight">
                <span className="block text-xs font-extrabold">Rodolfo Adrianzén</span>
                <span className="block text-[9px] text-[#75B8D8]">La Perla · 2023–2026</span>
              </div>
            </div>
          </div>
          <div className="relative flex-1 overflow-hidden bg-[#04213C]">
            <img src={centerItem.image} alt={centerItem.title} loading="lazy" className="img-zoom h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#031528]/95 via-[#04213C]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-4 pb-4 pt-6 text-center">
              <button type="button" onClick={() => onOpen(centerItem)} aria-label={centerItem.title} className="maritime-ripple m-btn relative mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5B800] text-[#04213C] shadow-2xl">
                <Play className="ml-0.5 h-6 w-6 fill-[#04213C]" aria-hidden="true" />
              </button>
              <h3 className="text-lg font-extrabold leading-tight text-white">{centerItem.title}</h3>
              <p className="mt-1.5 text-xs font-semibold text-[#F5B800]">{centerItem.category}</p>
            </div>
          </div>
          <PhoneBottomBar />
        </div>
      </div>
    </div>
  );
}

function MediosDialog({ dialogRef, selectedItem, closeItem }) {
  return (
    <dialog ref={dialogRef} closedby="any" aria-labelledby="medio-modal-title">
      {selectedItem && (
        <div className="w-full overflow-hidden rounded-3xl bg-white text-[#04213C] shadow-2xl">
          <div className="relative">
            <img src={selectedItem.image} alt={selectedItem.title} className="max-h-64 w-full object-cover" />
            <button type="button" onClick={closeItem} aria-label="Cerrar" className="touch-target absolute right-3 top-3 flex items-center justify-center rounded-full bg-[#04213C]/85 text-white"><X className="h-5 w-5" /></button>
          </div>
          <div className="p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0D5E8C]">
              <span className="rounded-full bg-[#F5B800] px-3 py-0.5 text-[#04213C]">{selectedItem.outlet}</span>
              <span>{selectedItem.date}</span>
              <span className="inline-flex items-center gap-1 text-slate-500"><Clock className="h-3.5 w-3.5" />{calculateReadingTime(selectedItem.body)} min de lectura</span>
            </div>
            <h1 id="medio-modal-title" className="mt-3 text-2xl font-extrabold">{selectedItem.title}</h1>
            <p className="mt-3 text-sm font-semibold text-slate-700">{selectedItem.summary}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{selectedItem.body}</p>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function MediosView() {
  const { items, activeIndex, setActiveIndex, centerItem, leftItem, rightItem, prev, next, dialogRef, selectedItem, openItem, closeItem } = useMedios();

  return (
    <section id="medios" aria-labelledby="medios-title" className="below-fold-section relative overflow-hidden bg-[#E7F4FC] py-16 text-[#04213C]">
      <PhotoBackdrop src="/img/fondos/fondo-chalets-1926.jpg" tone="sky" parallaxSpeed={0.12} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto max-w-2xl text-center">
          <h2 id="medios-title" className="text-4xl font-extrabold tracking-tight text-[#081F3F] sm:text-5xl">Blog y medios</h2>
          <p className="mt-2 text-base font-semibold text-[#081F3F] sm:text-xl">Notas, obras y presentaciones de Rodolfo Adrianzén</p>
          <div className="mx-auto mt-3 h-1.5 w-32 rounded-full bg-[#F5B800]" />
        </Reveal>
        <Reveal variant="scale" delay={100} className="mt-9 flex flex-col items-center justify-center gap-6 lg:flex-row lg:gap-7">
          <button type="button" onClick={prev} aria-label="Anterior" className="touch-target m-btn hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#04213C] shadow-lg hover:bg-[#F5B800] lg:flex"><ChevronLeft className="h-6 w-6" /></button>
          <SideCard key={`l-${leftItem.slug}`} item={leftItem} onOpen={openItem} />
          <PhoneMockup centerItem={centerItem} onOpen={openItem} />
          <SideCard key={`r-${rightItem.slug}`} item={rightItem} onOpen={openItem} />
          <button type="button" onClick={next} aria-label="Siguiente" className="touch-target m-btn hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#04213C] shadow-lg hover:bg-[#F5B800] lg:flex"><ChevronRight className="h-6 w-6" /></button>
        </Reveal>
        <div className="mt-6 flex items-center justify-center gap-2.5">
          {items.map((item, idx) => (
            <button key={item.slug} type="button" onClick={() => setActiveIndex(idx)} aria-label={item.title} className={`rounded-full transition-all duration-300 ${idx === activeIndex ? 'h-3.5 w-3.5 bg-[#F5B800] scale-110' : 'h-2.5 w-2.5 bg-slate-400 hover:bg-slate-500'}`} />
          ))}
        </div>
      </div>
      <MediosDialog dialogRef={dialogRef} selectedItem={selectedItem} closeItem={closeItem} />
    </section>
  );
}
