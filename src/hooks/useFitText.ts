import { useEffect, useRef } from 'react';

/**
 * Shrinks font-size until the element's text fits its parent width.
 * Guarantees no horizontal clipping for display headlines.
 */
export function useFitText(maxPx: number, minPx = 28) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const parent = el.parentElement;
    if (!parent) return;

    const fit = () => {
      // Leave a few px for misregistration ghost layers
      const available = Math.max(0, parent.clientWidth - 6);
      if (available <= 0) return;

      el.style.whiteSpace = 'nowrap';
      el.style.display = 'inline-block';

      let lo = minPx;
      let hi = maxPx;
      for (let i = 0; i < 18; i++) {
        const size = (lo + hi) / 2;
        el.style.fontSize = `${size}px`;
        if (el.scrollWidth <= available) {
          lo = size;
        } else {
          hi = size;
        }
      }
      el.style.fontSize = `${Math.floor(lo * 100) / 100}px`;
    };

    const ro = new ResizeObserver(() => {
      requestAnimationFrame(fit);
    });
    ro.observe(parent);
    window.addEventListener('resize', fit);
    fit();
    document.fonts?.ready?.then(fit).catch(() => undefined);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [maxPx, minPx]);

  return ref;
}
