import { useEffect, useRef, useState } from 'react';
import { getLenis } from '../lib/lenis';

const sections = [
  { id: 'hero', label: 'Intro' },
  { id: 'about', label: 'Story' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Journey' },
  { id: 'projects', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

export default function ScrollProgress() {
  const [activeSection, setActiveSection] = useState('hero');
  const fillRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef('hero');

  useEffect(() => {
    // Rail is xl+ only — skip all scroll work on phones/tablets
    if (!window.matchMedia('(min-width: 1280px)').matches) return;

    const fill = fillRef.current;
    if (!fill) return;

    const sectionIds = sections.map((section) => section.id);
    let rafId = 0;
    let pending = false;

    const apply = () => {
      pending = false;
      const scrollY = getLenis()?.scroll ?? window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, scrollY / maxScroll));

      fill.style.transform = `scaleY(${ratio})`;

      const pivot = scrollY + window.innerHeight * 0.4;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (pivot >= el.offsetTop) current = id;
      }

      if (current !== activeRef.current) {
        activeRef.current = current;
        setActiveSection(current);
      }
    };

    const onScroll = () => {
      if (pending) return;
      pending = true;
      rafId = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener('scroll', onScroll, { passive: true });

    let unsub: (() => void) | undefined;
    const tryBind = () => {
      const lenis = getLenis();
      if (lenis && !unsub) unsub = lenis.on('scroll', onScroll);
    };
    tryBind();
    const retry = window.setTimeout(tryBind, 250);

    return () => {
      window.removeEventListener('scroll', onScroll);
      unsub?.();
      window.clearTimeout(retry);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <nav
      aria-label="Section progress"
      className="pointer-events-none fixed right-2 top-1/2 z-40 hidden -translate-y-1/2 xl:block xl:right-3 2xl:right-5"
    >
      <div className="pointer-events-auto flex max-w-[7.5rem] flex-col items-end gap-3 2xl:max-w-none 2xl:flex-row 2xl:items-center">
        <div className="relative h-44 w-1.5 shrink-0 overflow-hidden border border-ink bg-proof 2xl:h-52" aria-hidden="true">
          <div
            ref={fillRef}
            className="absolute inset-x-0 top-0 h-full origin-top bg-signal"
            style={{ transform: 'scaleY(0)' }}
          />
        </div>

        <div className="hidden space-y-2 2xl:block 2xl:space-y-2.5">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isActive ? 'true' : undefined}
                className="group flex items-center justify-end gap-2"
              >
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-signal' : 'text-mute group-hover:text-ink'
                  }`}
                >
                  {section.label}
                </span>
                <span
                  className={`relative h-2.5 w-2.5 shrink-0 border-2 border-ink transition-colors ${
                    isActive ? 'bg-signal' : 'bg-transparent group-hover:bg-process'
                  }`}
                  aria-hidden="true"
                >
                  {isActive && (
                    <>
                      <span className="absolute left-1/2 top-[-3px] h-[calc(100%+6px)] w-px -translate-x-1/2 bg-signal" />
                      <span className="absolute left-[-3px] top-1/2 h-px w-[calc(100%+6px)] -translate-y-1/2 bg-signal" />
                    </>
                  )}
                </span>
              </a>
            );
          })}
        </div>

        {/* Compact dots at xl only (labels at 2xl) */}
        <div className="flex flex-col gap-2 2xl:hidden">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-label={section.label}
                aria-current={isActive ? 'true' : undefined}
                title={section.label}
                className={`h-2 w-2 border border-ink transition-colors ${
                  isActive ? 'bg-signal' : 'bg-transparent hover:bg-process'
                }`}
              />
            );
          })}
        </div>
      </div>
    </nav>
  );
}
