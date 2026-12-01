import React, { useState } from 'react';
import { AUTHOR_SIGNATURE, SLOGAN, portalMeta } from '@rodolfo-laperla/shared';
import { X, Shield } from 'lucide-react';
import { useDialogModal } from '../core/hooks/useDialogModal.hook.js';
import { Reveal } from './Reveal.view.jsx';

const LEGAL_DOCS = {
  privacidad: {
    title: 'Política de Privacidad y Ley N° 29733',
    body: 'Los datos personales proporcionados en el formulario «Hablemos» se utilizan exclusivamente para atender consultas y sugerencias ciudadanas sobre la gestión municipal en el distrito de La Perla. No se comercializan ni ceden a terceros.'
  },
  terminos: {
    title: 'Términos y Condiciones de Uso',
    body: 'Este portal reúne información documentada sobre obras costeras, El Mirador de La Perla, la primera Veterinaria Municipal, sectores georreferenciados y servicios vinculados al periodo 2023–2026 en el distrito de La Perla.'
  },
  arco: {
    title: 'Ejercicio de Derechos ARCO',
    body: `Conforme a la Ley N° 29733, puedes ejercer tus derechos de Acceso, Rectificación, Cancelación y Oposición escribiendo a ${portalMeta.correoTramite} con tu nombre completo y teléfono registrado.`
  }
};

function LegalDialog({ dialogRef, doc, onClose }) {
  return (
    <dialog ref={dialogRef} closedby="any" aria-labelledby="legal-dialog-title">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 text-[#04213C] shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#0D5E8C]" aria-hidden="true" />
            <h1 id="legal-dialog-title" className="text-lg font-extrabold">{doc.title}</h1>
          </div>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">{doc.body}</p>
        <div className="mt-6 flex justify-end">
          <button type="button" onClick={onClose} className="m-btn min-h-[38px] rounded-full bg-[#04213C] px-5 py-2 text-xs font-bold text-white hover:bg-[#073358]">
            Cerrar
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function LegalFooterView() {
  const [activeKey, setActiveKey] = useState(null);
  const dialogRef = useDialogModal(Boolean(activeKey), () => setActiveKey(null));
  const doc = LEGAL_DOCS[activeKey] || LEGAL_DOCS.privacidad;

  return (
    <footer className="relative overflow-hidden bg-[#04213C] pb-24 pt-12 text-slate-200 lg:pb-12">
      <Reveal variant="up" className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-8 md:flex-row">
          <div>
            <p className="text-xl font-extrabold text-[#F5B800]">{SLOGAN}</p>
            <p className="mt-1 text-sm text-slate-300">{portalMeta.alcalde} · Gestión Municipal La Perla ({portalMeta.periodo})</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
            <button type="button" onClick={() => setActiveKey('privacidad')} className="m-btn min-h-[38px] rounded-full border border-white/15 px-3.5 py-2 hover:bg-white/10">Política de Privacidad</button>
            <button type="button" onClick={() => setActiveKey('terminos')} className="m-btn min-h-[38px] rounded-full border border-white/15 px-3.5 py-2 hover:bg-white/10">Términos de Servicio</button>
            <button type="button" onClick={() => setActiveKey('arco')} className="m-btn min-h-[38px] rounded-full border border-[#14B8C4]/40 px-3.5 py-2 text-[#7DD3FC] hover:bg-[#14B8C4]/15">Derechos ARCO</button>
          </div>
        </div>
        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>Cumplimiento normativo: Ley N° 29733 (Protección de Datos Personales) · WCAG 2.1 AA/AAA.</p>
          <p>Ingeniería Web: {AUTHOR_SIGNATURE}</p>
        </div>
      </Reveal>
      <LegalDialog dialogRef={dialogRef} doc={doc} onClose={() => setActiveKey(null)} />
    </footer>
  );
}
