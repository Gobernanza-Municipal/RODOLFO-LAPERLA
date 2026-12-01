import React, { useState } from 'react';
import { ZoomIn, X, CheckCircle2 } from 'lucide-react';
import { INFOGRAFIAS_ITEMS } from '@rodolfo-laperla/shared';
import { useDialogModal } from '../../core/hooks/useDialogModal.hook.js';
import { Reveal } from '../../components/Reveal.view.jsx';

function InfografiaModal({ dialogRef, selected, onClose }) {
  return (
    <dialog ref={dialogRef} closedby="any" aria-labelledby="info-dialog-title">
      {selected && (
        <div className="w-full max-w-xl overflow-hidden rounded-3xl bg-white text-[#04213C] shadow-2xl">
          <div className="relative">
            <img src={selected.imagen} alt={selected.titulo} className="max-h-72 w-full object-cover" />
            <button type="button" onClick={onClose} aria-label="Cerrar infografía" className="touch-target absolute right-3 top-3 flex items-center justify-center rounded-full bg-[#04213C]/85 text-white"><X className="h-5 w-5" /></button>
          </div>
          <div className="p-6">
            <span className="rounded-full bg-[#F5B800] px-3 py-0.5 text-[11px] font-extrabold text-[#04213C]">{selected.categoria}</span>
            <h1 id="info-dialog-title" className="mt-2 text-xl font-extrabold">{selected.titulo}</h1>
            <p className="mt-2 text-sm text-slate-600">{selected.resumen}</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {selected.datosClave.map((d) => (
                <li key={d} className="flex items-center gap-2 rounded-xl bg-[#EEF4FA] px-3 py-2 text-xs font-bold text-[#04213C]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D5E8C]" /><span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </dialog>
  );
}

function InfografiaCard({ item, onSelect }) {
  return (
    <button type="button" data-tilt-card onClick={() => onSelect(item)} className="gpu-card group block w-full overflow-hidden rounded-3xl border border-[#04213C]/10 bg-white text-left shadow-md">
      <div className="relative aspect-[16/11] overflow-hidden bg-[#04213C]">
        <img src={item.imagen} alt={item.titulo} loading="lazy" className="img-zoom h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#04213C]/0 transition group-hover:bg-[#04213C]/40">
          <span className="grid h-12 w-12 scale-90 place-items-center rounded-full bg-[#F5B800] text-[#04213C] opacity-0 shadow-lg transition group-hover:scale-100 group-hover:opacity-100"><ZoomIn className="h-5 w-5" /></span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0D5E8C]">{item.categoria}</p>
          <h3 className="mt-1 text-base font-extrabold leading-snug text-[#04213C]">{item.titulo}</h3>
        </div>
        <span className="shrink-0 rounded-full bg-[#EEF4FA] px-3 py-1 text-[11px] font-extrabold text-[#0D5E8C] group-hover:bg-[#F5B800] group-hover:text-[#04213C]">Ampliar</span>
      </div>
    </button>
  );
}

export function InfografiasView() {
  const [selected, setSelected] = useState(null);
  const dialogRef = useDialogModal(Boolean(selected), () => setSelected(null));

  return (
    <section id="infografias" aria-labelledby="infografias-title" className="below-fold-section bg-[#EEF4FA] py-14 text-[#04213C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D5E8C]">Láminas Informativas</p>
          <h2 id="infografias-title" className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Infografías de Gestión</h2>
          <p className="mt-2 text-sm text-slate-600">Haz clic en cualquier lámina para ampliarla y revisar sus indicadores clave.</p>
        </Reveal>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INFOGRAFIAS_ITEMS.map((item, idx) => (
            <li key={item.id}><Reveal variant="up" delay={idx * 85}><InfografiaCard item={item} onSelect={setSelected} /></Reveal></li>
          ))}
        </ul>
      </div>
      <InfografiaModal dialogRef={dialogRef} selected={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
