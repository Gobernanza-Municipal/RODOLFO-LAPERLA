import React from 'react';

const TONE_SCRIMS = {
  dark: 'bg-gradient-to-b from-[#04213C]/85 via-[#04213C]/72 to-[#04213C]/88',
  navy: 'bg-gradient-to-r from-[#04213C]/88 via-[#072642]/74 to-[#04213C]/84',
  light: 'bg-gradient-to-b from-[#FAF7F2]/88 via-[#FAF7F2]/76 to-[#FAF7F2]/88',
  sky: 'bg-gradient-to-b from-[#EAF6FC]/88 via-[#E7F4FC]/76 to-[#EAF6FC]/90',
  white: 'bg-gradient-to-b from-white/88 via-white/75 to-white/90'
};

export function PhotoBackdrop({
  src,
  tone = 'dark',
  parallaxSpeed = 0.14,
  position = 'object-center',
  className = ''
}) {
  const scrimClass = TONE_SCRIMS[tone] || TONE_SCRIMS.dark;

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        data-parallax={parallaxSpeed}
        className={`photo-backdrop-img h-[124%] w-full -translate-y-[10%] object-cover ${position}`}
      />
      <div className={`absolute inset-0 ${scrimClass}`} />
    </div>
  );
}
