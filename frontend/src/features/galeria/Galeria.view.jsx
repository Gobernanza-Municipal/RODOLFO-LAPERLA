import React, { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Calendar, X } from 'lucide-react';
import { Reveal } from '../../components/Reveal.view.jsx';
import { useGaleria } from './useGaleria.hook.js';

const SLOT_LAYOUT = {
  '-3': { x: -535, w: 175, h: 320, rotateY: 36, scale: 0.96, z: 10 },
  '-2': { x: -362, w: 160, h: 252, rotateY: 26, scale: 0.97, z: 15 },
  '-1': { x: -202, w: 150, h: 200, rotateY: 16, scale: 0.98, z: 20 },
  '0': { x: 0, w: 258, h: 184, rotateY: 0, scale: 1.0, z: 30 },
  '1': { x: 202, w: 150, h: 200, rotateY: -16, scale: 0.98, z: 20 },
  '2': { x: 362, w: 160, h: 252, rotateY: -26, scale: 0.97, z: 15 },
  '3': { x: 535, w: 175, h: 320, rotateY: -36, scale: 0.96, z: 10 }
};

function GaleriaLightbox({ dialogRef, lightboxPhoto, closeLightbox }) {
  return (
    <dialog ref={dialogRef} closedby="any" aria-labelledby="galeria-lightbox-title">
      {lightboxPhoto && (
        <div className="w-full overflow-hidden rounded-3xl bg-white text-[#04213C] shadow-2xl">
          <div className="relative">
            <img src={lightboxPhoto.image} alt={lightboxPhoto.alt} className="max-h-[65dvh] w-full object-contain bg-[#04213C]" />
            <button type="button" onClick={closeLightbox} aria-label="Cerrar foto" className="touch-target absolute right-3 top-3 flex items-center justify-center rounded-full bg-[#04213C]/85 text-white hover:bg-[#04213C]"><X className="h-5 w-5" /></button>
          </div>
          <div className="p-6">
            <span className="inline-block rounded-full bg-[#F5B800] px-3 py-0.5 text-xs font-extrabold">{lightboxPhoto.album}</span>
            <h1 id="galeria-lightbox-title" className="mt-2 text-xl font-extrabold">{lightboxPhoto.title}</h1>
            <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4 text-[#0D5E8C]" />{lightboxPhoto.date}</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[#0D5E8C]" />{lightboxPhoto.location}</span>
            </div>
            <p className="mt-3 text-xs text-slate-500">Crédito: {lightboxPhoto.credit}</p>
          </div>
        </div>
      )}
    </dialog>
  );
}

function FanSlideButton({ photo, idx, total, activeIndex, dragOffset, isDragging, onActivate }) {
  let offset = idx - activeIndex;
  const half = Math.floor(total / 2);
  if (total > 2 && offset > half) offset -= total;
  if (total > 2 && offset < -half) offset += total;
  const slot = SLOT_LAYOUT[String(Math.max(-3, Math.min(3, offset)))];
  const isCenter = offset === 0;
  const isVisible = Math.abs(offset) <= 3;
  const xPos = slot.x + dragOffset * 0.72;
  const rotY = slot.rotateY - dragOffset * 0.06;

  return (
    <button
      type="button"
      aria-label={`${idx + 1} de ${total}: ${photo.title}`}
      onClick={() => onActivate(photo, idx, isCenter)}
      style={{
        width: `${slot.w}px`, height: `${slot.h}px`, zIndex: slot.z, opacity: isVisible ? 1 : 0, pointerEvents: isVisible ? 'auto' : 'none',
        transform: `translate3d(calc(-50% + ${xPos}px), -50%, 0) rotateY(${rotY}deg) scale(${slot.scale})`,
        transition: isDragging ? 'none' : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), width 480ms ease, height 480ms ease, opacity 380ms ease'
      }}
      className={`group absolute left-1/2 top-1/2 overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_18px_38px_-12px_rgba(4,33,60,0.32)] ring-1 ${isCenter ? 'ring-2 ring-[#F5B800]' : 'ring-slate-200/90'}`}
    >
      <div className="h-full w-full overflow-hidden rounded-xl bg-slate-100">
        <img src={photo.image} alt={photo.alt} draggable={false} loading="lazy" className="img-zoom pointer-events-none h-full w-full object-cover" />
      </div>
    </button>
  );
}

function FanCarousel({ photos, activeIndex, onCardClick, goPrev, goNext }) {
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ active: false, startX: 0, moved: false });

  const onDown = (e) => { dragRef.current = { active: true, startX: e.clientX, moved: false }; setIsDragging(true); };
  const onMove = (e) => {
    if (!dragRef.current.active) return;
    const d = e.clientX - dragRef.current.startX;
    if (Math.abs(d) > 8) dragRef.current.moved = true;
    setDragOffset(Math.max(-180, Math.min(180, d)));
  };
  const onUp = (e) => {
    if (!dragRef.current.active) return;
    const d = e.clientX - dragRef.current.startX;
    dragRef.current.active = false;
    setIsDragging(false);
    setDragOffset(0);
    if (d <= -40) goNext();
    else if (d >= 40) goPrev();
  };

  return (
    <div onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} style={{ touchAction: 'pan-y' }} className={`relative mx-auto h-[350px] w-full max-w-[1280px] overflow-hidden select-none [perspective:1100px] ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}>
      {photos.map((photo, idx) => (
        <FanSlideButton
          key={photo.slug} photo={photo} idx={idx} total={photos.length} activeIndex={activeIndex}
          dragOffset={dragOffset} isDragging={isDragging}
          onActivate={(p, i, center) => { if (!dragRef.current.moved) onCardClick(p, i, center); dragRef.current.moved = false; }}
        />
      ))}
    </div>
  );
}

function GaleriaControls({ photos, activeIndex, setActiveIndex, goPrev, goNext, currentPhoto }) {
  return (
    <>
      <div className="mt-2 flex items-center justify-center gap-5">
        <button type="button" onClick={goPrev} aria-label="Anterior" className="touch-target m-btn flex h-10 w-10 items-center justify-center rounded-full bg-[#EDF2F7] text-[#04213C] hover:bg-[#F5B800]"><ChevronLeft className="h-4 w-4" /></button>
        <div className="flex items-center gap-2">
          {photos.map((photo, idx) => (
            <button key={photo.slug} type="button" onClick={() => setActiveIndex(idx)} aria-label={`Ir a ${photo.title}`} className={`rounded-full transition-all duration-300 ${idx === activeIndex ? 'h-3 w-3 bg-[#F5B800] scale-110' : 'h-2.5 w-2.5 bg-slate-400/70 hover:bg-slate-500'}`} />
          ))}
        </div>
        <button type="button" onClick={goNext} aria-label="Siguiente" className="touch-target m-btn flex h-10 w-10 items-center justify-center rounded-full bg-[#EDF2F7] text-[#04213C] hover:bg-[#F5B800]"><ChevronRight className="h-4 w-4" /></button>
      </div>
      <div key={currentPhoto.slug} className="animate-panel-enter mt-4 text-center">
        <h3 className="text-lg font-extrabold text-[#04213C]">{currentPhoto.title}</h3>
        <p className="mt-1 text-xs font-medium text-[#415A77]">{currentPhoto.date} · {currentPhoto.location}</p>
      </div>
    </>
  );
}

export function GaleriaView() {
  const { albums, activeAlbum, selectAlbum, showAlbums, setShowAlbums, photos, activeIndex, setActiveIndex, currentPhoto, goPrev, goNext, dialogRef, lightboxPhoto, openLightbox, closeLightbox } = useGaleria();

  return (
    <section id="galeria" aria-labelledby="galeria-title" className="below-fold-section relative overflow-hidden border-t-4 border-[#F5B800] bg-white py-14 text-[#04213C]">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#0D5E8C]">06 · GALERÍA 3D</p>
          <h2 id="galeria-title" className="mt-2 text-3xl font-extrabold tracking-tight text-[#04213C] sm:text-5xl">La Perla en imágenes</h2>
          <p className="mt-2 text-sm font-medium text-[#415A77]">Rodolfo Adrianzén y las familias del distrito de La Perla</p>
          <button type="button" onClick={() => setShowAlbums((p) => !p)} aria-expanded={showAlbums} className="touch-target m-btn mt-4 inline-flex items-center gap-2 rounded-full bg-[#F5B800] px-6 py-2 text-xs font-extrabold text-[#04213C] shadow-sm hover:bg-[#E0A600]">
            <span>{showAlbums ? 'Ocultar álbumes' : 'Filtrar por álbumes'}</span><ArrowRight className="m-arrow-icon h-4 w-4" aria-hidden="true" />
          </button>
          {showAlbums && (
            <div className="animate-panel-enter mt-4 flex flex-wrap justify-center gap-2">
              {albums.map((album) => (
                <button key={album} type="button" onClick={() => selectAlbum(album)} className={`m-btn min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-bold ${activeAlbum === album ? 'bg-[#04213C] text-white shadow' : 'border border-[#04213C]/20 bg-white text-[#04213C] hover:bg-slate-100'}`}>
                  {album}
                </button>
              ))}
            </div>
          )}
        </Reveal>
        <Reveal variant="scale" delay={90} className="mt-4">
          <FanCarousel photos={photos} activeIndex={activeIndex} onCardClick={(photo, idx, isCenter) => (isCenter ? openLightbox(photo) : setActiveIndex(idx))} goPrev={goPrev} goNext={goNext} />
        </Reveal>
        <GaleriaControls photos={photos} activeIndex={activeIndex} setActiveIndex={setActiveIndex} goPrev={goPrev} goNext={goNext} currentPhoto={currentPhoto} />
      </div>
      <GaleriaLightbox dialogRef={dialogRef} lightboxPhoto={lightboxPhoto} closeLightbox={closeLightbox} />
    </section>
  );
}
