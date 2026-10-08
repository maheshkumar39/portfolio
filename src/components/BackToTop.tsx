import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { getLenis, scrollToTarget } from '../lib/lenis';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = window.__lenis?.scroll ?? window.scrollY;
      setShow(y > 700);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });

    // Lenis only on desktop — one short bind attempt, no endless polling
    let off: (() => void) | undefined;
    const tryBind = () => {
      const lenis = getLenis();
      if (!lenis || off) return;
      off = lenis.on('scroll', update);
    };
    tryBind();
    const retry = window.setTimeout(tryBind, 200);

    return () => {
      window.removeEventListener('scroll', update);
      window.clearTimeout(retry);
      off?.();
    };
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => scrollToTarget('#hero', 0)}
      className="fixed bottom-5 right-4 z-50 flex h-11 w-11 items-center justify-center border-2 border-ink bg-mark text-ink shadow-stamp-sm transition-transform hover:-translate-y-0.5 sm:right-5 md:bottom-8 md:right-8 xl:right-6"
    >
      <ArrowUp size={18} />
    </button>
  );
}
