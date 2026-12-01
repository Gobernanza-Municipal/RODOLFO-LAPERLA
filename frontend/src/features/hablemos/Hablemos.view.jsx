import React from 'react';
import { CheckCircle2, MessageCircle, PhoneCall } from 'lucide-react';
import { portalMeta } from '@rodolfo-laperla/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { useHablemos } from './useHablemos.hook.js';
import { SocialChannelsBar } from './SocialChannels.view.jsx';

const ZONAS = ['Sector 1 · Costanera y Mirador', 'Sector 2 · La Perla Baja', 'Sector 3 · Urb. Benjamín Doig / Batifora', 'Sector 4 · La Perla Alta'];

function ContactFields({ form, updateField }) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-nombre" className="block text-xs font-extrabold text-[#04213C]">Nombres y apellidos *</label>
          <input id="c-nombre" type="text" required placeholder="Ej. María Torres Quispe" value={form.nombre} onChange={(e) => updateField('nombre', e.target.value)} className="coastal-input mt-1 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-[#04213C]" />
        </div>
        <div>
          <label htmlFor="c-tel" className="block text-xs font-extrabold text-[#04213C]">Celular (9 dígitos) *</label>
          <input id="c-tel" type="tel" required placeholder="999888777" value={form.telefono} onChange={(e) => updateField('telefono', e.target.value)} className="coastal-input mt-1 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-[#04213C]" />
        </div>
      </div>
      <div>
        <label htmlFor="c-zona" className="block text-xs font-extrabold text-[#04213C]">Sector de La Perla *</label>
        <select id="c-zona" value={form.zona} onChange={(e) => updateField('zona', e.target.value)} className="coastal-input mt-1 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-[#04213C]">
          {ZONAS.map((z) => <option key={z} value={z}>{z}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="c-msg" className="block text-xs font-extrabold text-[#04213C]">Mensaje o propuesta vecinal *</label>
        <textarea id="c-msg" required rows={3} placeholder="Cuéntanos tu propuesta o necesidad en tu sector de La Perla..." value={form.mensaje} onChange={(e) => updateField('mensaje', e.target.value)} className="coastal-input mt-1 w-full rounded-xl border border-slate-300 bg-white p-4 text-sm text-[#04213C]" />
      </div>
    </>
  );
}

function HablemosInfoCol() {
  return (
    <Reveal variant="left" className="space-y-4 lg:col-span-5">
      <div className="overflow-hidden rounded-3xl border-2 border-[#0D5E8C]/20 bg-[#04213C] p-6 text-white shadow-2xl">
        <span className="inline-block rounded-full bg-[#F5B800] px-3 py-1 text-xs font-extrabold text-[#04213C]">Atención Directa · La Perla</span>
        <h3 className="mt-3 text-2xl font-extrabold">{portalMeta.alcalde}</h3>
        <p className="mt-1 text-sm text-[#7DD3FC]">{portalMeta.cargo} ({portalMeta.periodo})</p>
        <ul className="mt-5 space-y-3 text-xs text-slate-200">
          <li className="flex items-center gap-2"><PhoneCall className="h-4 w-4 text-[#F5B800]" /><span><strong>Serenazgo 24/7:</strong> {portalMeta.serenazgo}</span></li>
          <li className="flex items-center gap-2"><PhoneCall className="h-4 w-4 text-[#25D366]" /><span><strong>Aló Rentas WhatsApp:</strong> {portalMeta.rentasWhatsapp}</span></li>
          <li><strong>Palacio Municipal:</strong> {portalMeta.direccion}</li>
          <li><strong>Despacho Alcaldía:</strong> {portalMeta.correoAlcaldia}</li>
        </ul>
      </div>
      <SocialChannelsBar />
    </Reveal>
  );
}

export function HablemosView() {
  const { form, loading, error, success, updateField, handleSubmit } = useHablemos();

  return (
    <section id="hablemos" aria-labelledby="hablemos-title" className="below-fold-section relative overflow-hidden bg-[#EAF6FC] py-16 text-[#04213C]">
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <HablemosInfoCol />
        <Reveal variant="right" delay={100} className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5B800] text-[#04213C] shadow"><MessageCircle className="h-6 w-6" /></span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#0D5E8C]">08 · Hablemos</p>
              <h2 id="hablemos-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Sigamos en contacto</h2>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="mt-5 space-y-4 rounded-3xl border border-[#04213C]/10 bg-white/95 p-6 shadow-xl">
            <ContactFields form={form} updateField={updateField} />
            <fieldset className="space-y-2.5 pt-1">
              <legend className="visually-hidden">Autorizaciones legales</legend>
              <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-700">
                <input type="checkbox" checked={form.aceptoTerminos} onChange={(e) => updateField('aceptoTerminos', e.target.checked)} className="m-check mt-0.5" />
                <span>He leído y acepto los <strong>Términos y Condiciones del Servicio</strong>.</span>
              </label>
              <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-700">
                <input type="checkbox" checked={form.aceptoPrivacidad} onChange={(e) => updateField('aceptoPrivacidad', e.target.checked)} className="m-check mt-0.5" />
                <span>Autorizo el tratamiento de mis datos conforme a la <strong>Política de Privacidad (Ley N° 29733)</strong>.</span>
              </label>
            </fieldset>
            {error && <p role="alert" className="coastal-toast rounded-xl bg-red-50 px-4 py-2.5 text-xs font-bold text-red-700">{error}</p>}
            {success && (
              <p role="status" className="coastal-toast flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" /><span>{success}</span>
              </p>
            )}
            <button type="submit" disabled={loading} className="touch-target m-btn w-full rounded-full bg-[#F5B800] px-6 py-3.5 text-sm font-extrabold text-[#04213C] shadow-md hover:bg-[#E0A600] disabled:opacity-60">
              {loading ? 'Enviando mensaje...' : 'Enviar mensaje al Alcalde'}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
