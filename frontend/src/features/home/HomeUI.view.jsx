import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView } from 'motion/react';
import { X } from 'lucide-react';
import { drawerBackdrop, drawerPanel, EASE_OUT_EXPO, irisReveal, maskUp } from './motionPresets.js';

// Red hexagonal del diseño de Canva, con nodos que respiran (fx-ambient-halo).
export function HexNetwork({ tone = 'light', className = '' }) {
  const id = useId().replace(/:/g, '');
  const stroke = tone === 'dark' ? 'rgba(56, 224, 255, 0.55)' : 'rgba(34, 170, 220, 0.45)';
  const node = tone === 'dark' ? '#6ff3ff' : '#38bdf8';
  return (
    <svg className={`home-hex ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`hex-${id}`} width="96" height="166" patternUnits="userSpaceOnUse" patternTransform="scale(0.9)">
          <path d="M48 0 L96 27.7 L96 83 L48 110.7 L0 83 L0 27.7 Z M48 110.7 L48 166" fill="none" stroke={stroke} strokeWidth="1.2" />
          {[[48, 0], [96, 27.7], [96, 83], [48, 110.7], [0, 83], [0, 27.7]].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.6" fill={node} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#hex-${id})`} />
    </svg>
  );
}

// fx-text-mask-up: cada línea sube desde una máscara.
// El disparador es el contenedor visible (el texto oculto no intersecta).
export function MaskLine({ children, delay = 0, className = '' }) {
  const { initial, whileInView, viewport, transition } = maskUp(delay);
  return (
    <motion.span initial="hidden" whileInView="visible" viewport={viewport} className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span className="block" variants={{ hidden: initial, visible: { ...whileInView, transition } }}>{children}</motion.span>
    </motion.span>
  );
}

// animated-kpi-counter: cuenta hasta el valor cuando entra en pantalla.
export function AnimatedCounter({ to, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, to, { duration: 1.4, ease: EASE_OUT_EXPO, onUpdate: (v) => setVal(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);
  return <strong ref={ref} className={className}>{val.toLocaleString('es-PE')}</strong>;
}

// slide-over-drawer: panel lateral con backdrop, Esc y foco.
export function HomeDrawer({ open, onClose, title, children, wide = false }) {
  const panelRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => panelRef.current?.focus(), 30);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]">
          <motion.div {...drawerBackdrop} className="absolute inset-0 bg-[#041a3a]/55 backdrop-blur-sm" onClick={onClose} />
          <motion.aside
            {...drawerPanel}
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={`absolute inset-y-0 right-0 flex w-full flex-col bg-white shadow-2xl outline-none ${wide ? 'max-w-5xl' : 'max-w-lg'}`}
          >
            <header className="flex items-center justify-between gap-4 border-b border-sky-100 bg-gradient-to-r from-[#e8f7fe] to-white px-6 py-4">
              <h2 id={titleId} className="home-display text-xl text-[#0b3a52]">{title}</h2>
              <button type="button" onClick={onClose} aria-label="Cerrar" className="home-icon-btn"><X className="h-5 w-5" /></button>
            </header>
            <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

// img-iris-reveal: el contenedor dispara; la imagen se abre en círculo.
export function IrisFigure({ children, className = '' }) {
  const { initial, whileInView, viewport, transition } = irisReveal;
  return (
    <motion.figure initial="hidden" whileInView="visible" viewport={viewport} className={className}>
      <motion.div className="h-full w-full" variants={{ hidden: initial, visible: { ...whileInView, transition } }}>{children}</motion.div>
    </motion.figure>
  );
}
