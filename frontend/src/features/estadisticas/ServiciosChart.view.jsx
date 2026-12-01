import React, { useState } from 'react';
import { BarChart3, Table } from 'lucide-react';
import { SERVICIOS_CHART_YEARS, SERVICIOS_CHART_SERIES } from '@rodolfo-laperla/shared';
import { Reveal } from '../../components/Reveal.view.jsx';

function AnimatedBarsStage({ series }) {
  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-[#FAF7F2] p-6">
      <div className="grid h-56 grid-cols-4 items-end gap-4 pt-6 sm:gap-8">
        {series.vals.map((val, i) => {
          const pct = Math.round((val / series.max) * 100);
          const isLast = i === series.vals.length - 1;
          return (
            <div key={SERVICIOS_CHART_YEARS[i]} className="flex h-full flex-col items-center justify-end">
              <span className="mb-1.5 text-xs font-extrabold text-[#04213C]">{val.toLocaleString('es-PE')}</span>
              <div
                style={{ height: `${pct}%` }}
                className={`w-full max-w-[68px] rounded-t-xl transition-all duration-700 ${
                  isLast ? 'bg-[#F5B800] ring-2 ring-[#04213C]' : 'bg-[#0D5E8C] hover:bg-[#04213C]'
                }`}
              />
              <span className="mt-2 text-xs font-extrabold text-[#04213C]">{SERVICIOS_CHART_YEARS[i]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AccessibleDataTable({ series }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-4">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{series.titulo}</caption>
        <thead>
          <tr className="border-b border-slate-200 text-xs font-extrabold uppercase text-[#0D5E8C]">
            <th className="py-2 pr-4">Año</th>
            <th className="py-2 pr-4">{series.titulo}</th>
            <th className="py-2 text-right">Unidad</th>
          </tr>
        </thead>
        <tbody>
          {SERVICIOS_CHART_YEARS.map((y, i) => (
            <tr key={y} className="border-b border-slate-100">
              <td className="py-2.5 pr-4 font-extrabold text-[#04213C]">{y}</td>
              <td className="py-2.5 pr-4 font-bold tabular-nums text-[#04213C]">{series.vals[i].toLocaleString('es-PE')}</td>
              <td className="py-2.5 text-right text-xs text-slate-600">{series.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ServiciosChartView() {
  const [activeKey, setActiveKey] = useState('seguridad');
  const [showTable, setShowTable] = useState(false);
  const series = SERVICIOS_CHART_SERIES[activeKey] || SERVICIOS_CHART_SERIES.seguridad;

  return (
    <section aria-labelledby="estadisticas-title" className="below-fold-section bg-white py-14 text-[#04213C]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal variant="up" className="rounded-3xl border border-[#04213C]/10 bg-white p-6 shadow-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D5E8C]">Evolución Anual 2023–2026</p>
              <h2 id="estadisticas-title" className="mt-1 text-2xl font-extrabold sm:text-3xl">{series.titulo}</h2>
              <p className="mt-1 text-xs text-slate-600">{series.sub}</p>
            </div>
            <button type="button" onClick={() => setShowTable((v) => !v)} aria-pressed={showTable} className="m-btn inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#04213C]/20 bg-[#FAF7F2] px-4 py-2 text-xs font-extrabold text-[#04213C] hover:bg-[#F5B800]">
              {showTable ? <BarChart3 className="h-4 w-4" /> : <Table className="h-4 w-4" />}
              <span>{showTable ? 'Ver como gráfico' : 'Ver como tabla'}</span>
            </button>
          </div>
          <div role="tablist" aria-label="Indicadores anuales" className="mt-5 flex flex-wrap gap-2">
            {Object.entries(SERVICIOS_CHART_SERIES).map(([k, item]) => (
              <button key={k} role="tab" type="button" aria-selected={k === activeKey} onClick={() => setActiveKey(k)} className={`m-btn min-h-[38px] rounded-full px-4 py-1.5 text-xs font-extrabold ${k === activeKey ? 'bg-[#04213C] text-[#F5B800]' : 'border border-slate-200 bg-white text-[#04213C] hover:bg-slate-100'}`}>
                {item.tab}
              </button>
            ))}
          </div>
          {showTable ? <AccessibleDataTable series={series} /> : <AnimatedBarsStage series={series} />}
        </Reveal>
      </div>
    </section>
  );
}
