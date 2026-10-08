import { useEffect, useRef, useState } from 'react';

/**
 * Keeps observing — ambient section loops should pause when offscreen.
 * Unlike useInView (one-shot reveal), this stays live for FPS-friendly ambient motion.
 */
export function useSectionActive<T extends HTMLElement = HTMLElement>(
  rootMargin = '0px 0px -12% 0px'
) {
  const ref = useRef<T | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setActive(true);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.18, rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);

  return { ref, active };
}
