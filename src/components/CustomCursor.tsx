import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const hotRef = useRef(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    const el = cursorRef.current;
    if (!el) return;

    document.documentElement.classList.add('has-custom-cursor');
    el.style.opacity = '1';

    let x = -100;
    let y = -100;
    let raf = 0;
    let pending = false;

    const render = () => {
      pending = false;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${
        hotRef.current ? 1.55 : 1
      })`;
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!pending) {
        pending = true;
        raf = requestAnimationFrame(render);
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const next = Boolean(target?.closest('a, button, input, textarea, label, [data-cursor="hot"]'));
      if (next === hotRef.current) return;
      hotRef.current = next;
      el.dataset.hot = next ? 'true' : 'false';
      if (!pending) {
        pending = true;
        raf = requestAnimationFrame(render);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[100] opacity-0 mix-blend-difference will-change-transform"
      data-hot="false"
      aria-hidden="true"
    >
      <div className="relative h-5 w-5">
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-proof" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-proof" />
        <span className="cursor-dot absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-signal" />
      </div>
    </div>
  );
}
