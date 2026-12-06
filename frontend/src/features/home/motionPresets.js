// Presets portados de E:\GUIA\uxui\motion-showcase (src/data/*).
// Cada uno indica el id del efecto original en el catálogo.

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
export const EASE_ENTER = [0.22, 1, 0.36, 1];

const VIEW_ONCE = { once: true, amount: 0.25 };

// fx-text-mask-up — Revelado editorial con máscara
export const maskUp = (delay = 0) => ({
  initial: { y: '105%', opacity: 0.2 },
  whileInView: { y: '0%', opacity: 1 },
  viewport: VIEW_ONCE,
  transition: { duration: 0.75, ease: EASE_OUT_EXPO, delay }
});

// fx-text-blur-reveal — Revelado de enfoque (blur → nítido)
export const blurReveal = (delay = 0) => ({
  initial: { opacity: 0, filter: 'blur(12px)', y: 12 },
  whileInView: { opacity: 1, filter: 'blur(0px)', y: 0 },
  viewport: VIEW_ONCE,
  transition: { duration: 0.8, ease: EASE_ENTER, delay }
});

// img-ken-burns — Zoom cinematográfico
export const kenBurns = {
  initial: { scale: 1.12, opacity: 0.6 },
  whileInView: { scale: 1, opacity: 1 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 1.4, ease: EASE_ENTER }
};

// img-iris-reveal — Revelado circular iris
export const irisReveal = {
  initial: { clipPath: 'circle(8% at 50% 45%)', opacity: 0.3, scale: 1.06 },
  whileInView: { clipPath: 'circle(85% at 50% 45%)', opacity: 1, scale: 1 },
  viewport: VIEW_ONCE,
  transition: { duration: 0.95, ease: EASE_ENTER }
};

// scroll-zoom-reveal — Zoom suave al scrollear
export const scrollZoom = {
  initial: { opacity: 0, scale: 0.86, y: 24 },
  whileInView: { opacity: 1, scale: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: EASE_ENTER }
};

// scroll-slide-left-reveal — Entrada lateral fluida
export const slideIn = (from = 'left', delay = 0) => ({
  initial: { opacity: 0, x: from === 'left' ? -56 : 56 },
  whileInView: { opacity: 1, x: 0 },
  viewport: VIEW_ONCE,
  transition: { duration: 0.7, ease: EASE_ENTER, delay }
});

// scroll-rotate-rise — Ascenso con inclinación
export const rotateRise = (delay = 0) => ({
  initial: { opacity: 0, y: 48, rotate: -2.5 },
  whileInView: { opacity: 1, y: 0, rotate: 0 },
  viewport: VIEW_ONCE,
  transition: { duration: 0.75, ease: EASE_ENTER, delay }
});

// bento-stagger-reveal — Aparición en ola
export const bentoGrid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};
export const bentoTile = {
  hidden: { opacity: 0, y: 22, scale: 0.94 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

// trans-scale-spring-pop — Entrada pop con rebote controlado
export const springPop = {
  initial: { opacity: 0, scale: 0.6 },
  animate: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 18 } },
  exit: { opacity: 0, scale: 0.8, transition: { duration: 0.18 } }
};

// slide-over-drawer — Panel lateral deslizable
export const drawerPanel = {
  initial: { x: '100%' },
  animate: { x: 0, transition: { type: 'spring', stiffness: 360, damping: 32 } },
  exit: { x: '100%', transition: { duration: 0.22, ease: EASE_ENTER } }
};
export const drawerBackdrop = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
};
