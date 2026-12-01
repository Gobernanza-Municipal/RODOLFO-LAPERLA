import React, { useState } from 'react';
import { PieChart, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../../components/Reveal.view.jsx';

const SECTORES_STATS = [
  { id: 's1', code: 'Sector 1', nombre: 'Costanera y El Mirador de La Perla', foco: 'Infraestructura Costera y Seguridad', pct: 96, monto: '3 niveles + Skatepark + Serenazgo', color: '#F5B800' },
  { id: 's2', code: 'Sector 2', nombre: 'La Perla Baja y Plaza Principal', foco: '1.ª Veterinaria Municipal y Cultura', pct: 94, monto: 'Clínica Veterinaria + Ferias', color: '#14B8C4' },
  { id: 's3', code: 'Sector 3', nombre: 'Urb. Benjamín Doig y Parque Batifora', foco: 'Parques, Iluminación LED y Vías', pct: 92, monto: 'Áreas verdes + Aló Rentas', color: '#38BDF8' },
  { id: 's4', code: 'Sector 4', nombre: 'La Perla Alta y Eje Av. Venezuela', foco: 'Serenazgo 24/7, CIAM y OMAPED', pct: 95, monto: 'Central 908 863 164 + Patrullaje', color: '#22C55E' }
];

const EJES_BREAKDOWN = [
  { label: 'Seguridad Ciudadana y Videovigilancia 24/7', pct: 34, color: '#F5B800' },
  { label: 'Recuperación Costera, Parques y Vías Urbanas', pct: 32, color: '#14B8C4' },
  { label: 'Bienestar Animal (1.ª Veterinaria) y Salud', pct: 20, color: '#38BDF8' },
  { label: 'Cultura, Gastronomía y Reactivación Económica', pct: 14, color: '#22C55E' }
];

function EjesBreakdownCard({ current }) {
  return (
    <Reveal variant="right" delay={100} className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white p-6 text-[#04213C] shadow-xl lg:col-span-5">
      <div>
        <span className="inline-block rounded-full bg-[#F5B800] px-3 py-0.5 text-xs font-extrabold">{current.code} seleccionado</span>
        <h3 className="mt-2 text-xl font-extrabold">{current.nombre}</h3>
        <p className="mt-1 text-xs font-semibold text-[#0D5E8C]">Enfoque principal: {current.foco}</p>
        <div className="mt-5 border-t border-slate-200 pt-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Distribución de Esfuerzo Municipal</h4>
          <div className="mt-3 flex h-4 w-full overflow-hidden rounded-full">
            {EJES_BREAKDOWN.map((e) => (
              <div key={e.label} style={{ width: `${e.pct}%`, backgroundColor: e.color }} title={`${e.label}: ${e.pct}%`} />
            ))}
          </div>
          <ul className="mt-4 space-y-2.5 text-xs">
            {EJES_BREAKDOWN.map((e) => (
              <li key={e.label} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-semibold"><span style={{ backgroundColor: e.color }} className="h-3 w-3 shrink-0 rounded-sm" /><span>{e.label}</span></span>
                <strong className="font-extrabold">{e.pct}%</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-2 rounded-2xl bg-[#EEF4FA] p-3.5 text-xs font-bold text-[#04213C]">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D5E8C]" /><span>Entregable destacado: {current.monto}</span>
      </div>
    </Reveal>
  );
}

export function SectoresDiagramaView() {
  const [selectedId, setSelectedId] = useState('s1');
  const current = SECTORES_STATS.find((s) => s.id === selectedId) || SECTORES_STATS[0];

  return (
    <section aria-labelledby="diagrama-sectores-title" className="bg-[#04213C] py-16 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal variant="up" className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#14B8C4]">Diagrama de Cobertura Territorial</p>
            <h2 id="diagrama-sectores-title" className="mt-1 text-3xl font-extrabold sm:text-4xl">Ejecución por Sector y Eje Estratégico</h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-[#F5B800]">
            <PieChart className="h-4 w-4" /><span>Balance de Gestión 2023–2026</span>
          </span>
        </Reveal>
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal variant="left" className="space-y-4 rounded-3xl border border-white/15 bg-[#073358]/70 p-6 lg:col-span-7">
            <h3 className="text-base font-extrabold text-[#F5B800]">Cumplimiento de Metas por Sector Territorial</h3>
            {SECTORES_STATS.map((s) => {
              const active = s.id === selectedId;
              return (
                <button key={s.id} type="button" onClick={() => setSelectedId(s.id)} className={`block w-full rounded-2xl border p-4 text-left transition ${active ? 'border-[#F5B800] bg-[#04213C] shadow-lg' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}>
                  <div className="flex items-center justify-between text-xs font-extrabold"><span>{s.code} · {s.nombre}</span><span className="text-[#F5B800]">{s.pct}%</span></div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10"><div style={{ width: `${s.pct}%`, backgroundColor: s.color }} className="h-full rounded-full transition-all duration-700" /></div>
                  <p className="mt-1.5 text-[11px] text-slate-300">{s.foco} — <strong className="text-white">{s.monto}</strong></p>
                </button>
              );
            })}
          </Reveal>
          <EjesBreakdownCard current={current} />
        </div>
      </div>
    </section>
  );
}
