import React, { useState } from 'react';

export function CookieBannerView() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem('lp_cookie_notice') === '1';
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const accept = () => {
    try {
      localStorage.setItem('lp_cookie_notice', '1');
    } catch {}
    setDismissed(true);
  };

  return (
    <aside
      aria-label="Aviso de privacidad"
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto flex max-w-4xl flex-col items-start justify-between gap-3 rounded-2xl border border-[#07254C]/15 bg-white p-4 shadow-xl sm:flex-row sm:items-center"
    >
      <p className="text-xs leading-relaxed text-[#475569]">
        Este portal ciudadano utiliza únicamente almacenamiento técnico esencial y cumple con la{' '}
        <strong className="text-[#07254C]">Ley N° 29733</strong> de Protección de Datos Personales.
      </p>
      <button
        type="button"
        onClick={accept}
        className="min-h-[44px] shrink-0 rounded-full bg-[#07254C] px-5 py-2 text-xs font-bold text-white hover:bg-[#0F4C81]"
      >
        Entendido
      </button>
    </aside>
  );
}
