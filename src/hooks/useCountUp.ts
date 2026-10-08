import { useEffect, useRef } from 'react';

/**
 * Direct DOM updates — no React re-render per frame (keeps FPS stable).
 */
export function useCountUp(target: number, enabled: boolean, duration = 1100) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!enabled) {
      el.textContent = '0';
      return;
    }

    let raf = 0;
    const start = performance.now();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      el.textContent = String(target);
      return;
    }

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // punchy ease — stamps hard near the end
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, enabled, duration]);

  return ref;
}
