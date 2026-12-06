import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { HOME_CONTACTO as C, invitacionInputSchema } from '@rodolfo-laperla/shared';
import { submitInvitacion } from '../../core/api/apiClient.js';
import { HexNetwork, HomeDrawer, MaskLine } from './HomeUI.view.jsx';
import { blurReveal, slideIn, springPop } from './motionPresets.js';

const INITIAL = { celular: '', correo: '', aceptoPrivacidad: false };

function useInvitacion() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState('idle'); // idle | loading | ok
  const [error, setError] = useState('');
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const submit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;
    setError('');
    const parsed = invitacionInputSchema.safeParse(form);
    if (!parsed.success) { setError(parsed.error.issues[0].message); return; }
    setStatus('loading');
    try {
      await submitInvitacion(parsed.data);
      setStatus('ok');
      setForm(INITIAL);
    } catch (err) {
      setError(err.message);
      setStatus('idle');
    }
  };
  return { form, status, error, update, submit, reset: () => setStatus('idle') };
}

function Confirmacion({ onReset }) {
  return (
    <motion.div key="ok" {...springPop} role="status" className="flex flex-col items-center py-8 text-center">
      <CheckCircle2 className="h-16 w-16 text-emerald-500" aria-hidden="true" />
      <p className="mt-4 text-xl font-semibold text-[#0b3a52]">{C.confirmacion}</p>
      <button type="button" onClick={onReset} className="mt-6 text-sm font-semibold text-sky-700 underline underline-offset-4">Registrar otro número</button>
    </motion.div>
  );
}

function InvitacionForm({ inv, onAviso }) {
  const { form, status, error, update, submit } = inv;
  return (
    <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={submit} noValidate className="space-y-5">
      <div>
        <label htmlFor="inv-celular" className="home-label">Celular</label>
        <input id="inv-celular" type="tel" inputMode="numeric" autoComplete="tel" required maxLength={11} placeholder="9XX XXX XXX" value={form.celular} onChange={(e) => update('celular', e.target.value)} className="home-input" />
      </div>
      <div>
        <label htmlFor="inv-correo" className="home-label">Correo electrónico <span className="font-semibold">(opcional)</span></label>
        <input id="inv-correo" type="email" autoComplete="email" value={form.correo} onChange={(e) => update('correo', e.target.value)} className="home-input" />
      </div>
      <label className="flex cursor-pointer items-center gap-3 text-lg text-[#23455a]">
        <input type="checkbox" checked={form.aceptoPrivacidad} onChange={(e) => update('aceptoPrivacidad', e.target.checked)} className="h-6 w-6 shrink-0 accent-[#0e5a6e]" />
        <span>Acepto el <button type="button" onClick={onAviso} className="font-semibold text-sky-700 underline underline-offset-4">aviso de privacidad</button></span>
      </label>
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} role="alert" className="text-sm font-semibold text-red-600">{error}</motion.p>
        )}
      </AnimatePresence>
      <motion.button type="submit" whileTap={{ scale: 0.97 }} disabled={status === 'loading'} className="home-btn home-btn-dark w-full justify-center py-4 text-xl lg:text-2xl">
        {status === 'loading' ? <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" /> : null}
        {C.cta} <ArrowRight className="h-6 w-6" aria-hidden="true" />
      </motion.button>
    </motion.form>
  );
}

export function ContactoSection() {
  const inv = useInvitacion();
  const [aviso, setAviso] = useState(false);

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="home-light relative overflow-hidden">
      <HexNetwork className="home-hex-corner-right" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-20 lg:grid-cols-[1fr_1.05fr] lg:px-8 lg:py-0">
        <motion.figure {...slideIn('left')} className="home-fade-right order-2 mx-auto w-full max-w-[560px] lg:order-1 lg:max-w-none lg:self-end">
          <img src={C.imagen} alt={C.imagenAlt} width="870" height="900" loading="lazy" className="w-full" />
        </motion.figure>
        <div className="order-1 lg:order-2 lg:py-20">
          <h2 id="contacto-titulo" className="home-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.95] text-[#0b3a52]">
            <MaskLine>{C.tituloLinea1}</MaskLine>
            <MaskLine delay={0.12}>{C.tituloLinea2}</MaskLine>
          </h2>
          <motion.p {...blurReveal(0.2)} className="mt-4 max-w-xl text-xl leading-relaxed text-[#1f3f54] lg:text-2xl">{C.intro}</motion.p>
          <motion.div {...blurReveal(0.3)} className="home-form-card mt-8">
            <AnimatePresence mode="wait">
              {inv.status === 'ok' ? <Confirmacion onReset={inv.reset} /> : <InvitacionForm inv={inv} onAviso={() => setAviso(true)} />}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
      <HomeDrawer open={aviso} onClose={() => setAviso(false)} title="Aviso de privacidad">
        <div className="space-y-4 text-[#23455a]">
          <p>{C.avisoPrivacidad}</p>
          <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">Versión provisional: el aviso definitivo se publicará antes de activar las invitaciones.</p>
        </div>
      </HomeDrawer>
    </section>
  );
}
