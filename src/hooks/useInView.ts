import { useEffect, useRef, useState } from 'react';

type Options = {
  /** Intersection ratio to trigger (0–1) */
  threshold?: number;
  /** Fire slightly before fully in view for snappier press */
  rootMargin?: string;
};

export function useInView({
  threshold = 0.12,
  rootMargin = '0px 0px -10% 0px',
}: Options = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Already on screen (e.g. hero-adjacent) — show immediately, no flash
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        obs.disconnect();
      },
      { threshold, rootMargin }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, rootMargin]);

  return { ref, visible };
}
