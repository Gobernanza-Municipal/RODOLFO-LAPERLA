import React, { useRef, useState } from 'react';
import { Check, Share2 } from 'lucide-react';

async function triggerShareOrCopy() {
  const url = window.location.href;
  if (navigator.share) {
    await navigator.share({ title: document.title, url });
    return { copied: false, msg: 'Enlace compartido' };
  }
  await navigator.clipboard.writeText(url);
  return { copied: true, msg: 'Enlace copiado' };
}

export function ShareLinkButtonView({ label = 'Compartir enlace', variant = 'gold' }) {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  const handleShare = async () => {
    try {
      const res = await triggerShareOrCopy();
      setCopied(res.copied);
      setStatus(res.msg);
    } catch {
      setStatus('No se pudo copiar');
    }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { setCopied(false); setStatus(''); }, 2200);
  };

  const cls = variant === 'gold'
    ? 'bg-[#F5B800] text-[#07254C] hover:bg-[#E0A600]'
    : 'bg-white/10 text-white border border-white/25 hover:bg-white/20';

  return (
    <span className="relative inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleShare}
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-transform active:scale-95 ${cls}`}
      >
        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
        <span>{copied ? 'Enlace copiado' : label}</span>
      </button>
      <span role="status" className="sr-only">{status}</span>
    </span>
  );
}
