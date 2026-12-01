import React, { useEffect, useRef, useState } from 'react';

function parseMetricString(raw) {
  const str = String(raw ?? '');
  const match = str.match(/^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numRaw, suffix] = match;
  const cleanNum = Number(numRaw.replace(/,/g, ''));
  if (!Number.isFinite(cleanNum)) return null;
  const hasComma = numRaw.includes(',');
  const decimals = numRaw.includes('.') ? numRaw.split('.')[1].length : 0;
  return { prefix, target: cleanNum, suffix, hasComma, decimals };
}

function formatNumber(val, { hasComma, decimals }) {
  const fixed = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
  if (!hasComma) return fixed;
  const [intPart, decPart] = fixed.split('.');
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decPart ? `${withCommas}.${decPart}` : withCommas;
}

function useIntersectionStart(spanRef, parsed, value) {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = spanRef.current;
    if (!node || !parsed) return undefined;
    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      node.textContent = String(value);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [spanRef, parsed, started, value]);

  return started;
}

export function AnimatedMetric({ value, duration = 1100, className = '' }) {
  const spanRef = useRef(null);
  const parsed = parseMetricString(value);
  const started = useIntersectionStart(spanRef, parsed, value);

  useEffect(() => {
    const node = spanRef.current;
    if (!started || !node || !parsed) return undefined;
    let rafId = 0;
    const startTime = performance.now();
    const step = (now) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 4);
      node.textContent = `${parsed.prefix}${formatNumber(parsed.target * eased, parsed)}${parsed.suffix}`;
      if (elapsed < 1) rafId = requestAnimationFrame(step);
      else node.textContent = String(value);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, duration, parsed, value]);

  return (
    <span ref={spanRef} data-m-count className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}
