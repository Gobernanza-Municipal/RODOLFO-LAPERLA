import React, { useEffect, useState } from 'react';

export function PreloaderView() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const minTimer = setTimeout(() => setVisible(false), 650);
    const failSafe = setTimeout(() => setVisible(false), 2500);
    return () => {
      clearTimeout(minTimer);
      clearTimeout(failSafe);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07254C] text-white transition-opacity duration-300"
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <span className="absolute inset-0 rounded-full border-2 border-[#F5B800]/30 animate-ping" />
        <span className="h-12 w-12 rounded-full border-2 border-[#F5B800] border-t-transparent animate-spin" />
      </div>
      <p className="mt-4 text-xs font-semibold tracking-[0.2em] uppercase text-[#F5B800]">
        La Perla · Callao
      </p>
    </div>
  );
}
