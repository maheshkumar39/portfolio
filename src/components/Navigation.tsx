import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Story', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#experience' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    let rafId: number | null = null;
    const sectionIds = ['hero', ...navLinks.map((link) => link.href.slice(1))];

    const updateNavState = () => {
      const y = window.__lenis?.scroll ?? window.scrollY;
      setScrolled(y > 24);

      const pivot = y + window.innerHeight * 0.35;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (pivot >= el.offsetTop) current = id;
      }

      setActive(current === 'hero' ? '' : current);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateNavState);
    };

    updateNavState();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Lenis only exists on desktop — don't poll forever on mobile
    let off: (() => void) | undefined;
    const tryBindLenis = () => {
      if (window.__lenis && !off) {
        off = window.__lenis.on('scroll', onScroll);
      }
    };
    tryBindLenis();
    const retry = window.setTimeout(tryBindLenis, 250);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(retry);
      off?.();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Close drawer when resizing up to desktop nav (lg+)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || open ? 'border-b-2 border-ink bg-proof' : 'bg-transparent'
      }`}
    >
      <nav
        className="page-pad flex items-center justify-between gap-3 py-3 sm:py-3.5"
        aria-label="Primary"
      >
        <a
          href="#hero"
          className="group flex min-w-0 items-center gap-2 sm:gap-2.5"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-ink bg-signal font-display text-xs font-extrabold text-ink shadow-stamp-sm transition-transform group-hover:-translate-y-0.5 sm:h-9 sm:w-9 sm:text-sm">
            MK
          </span>
          <span className="truncate font-display text-base font-extrabold tracking-tight text-ink sm:text-lg">
            MAHESH
            <span className="text-signal">.</span>
          </span>
        </a>

        {/* Desktop links from lg — laptops get full nav, not hamburger */}
        <ul className="hidden items-center gap-0 lg:flex">
          {navLinks.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex items-center gap-1.5 px-2 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors xl:px-3.5 xl:text-[11px] xl:tracking-[0.18em] ${
                    isActive ? 'text-signal' : 'text-mute hover:text-ink'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 border border-current transition-colors ${
                      isActive ? 'bg-signal' : 'bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            data-magnetic
            data-magnetic-strength="0.14"
            className="btn-signal magnetic hidden !px-3 !py-2 !text-xs lg:inline-flex xl:!px-4"
          >
            Start a Project
          </a>

          <button
            className="border-2 border-ink bg-proof p-2 text-ink transition-colors hover:bg-ink hover:text-proof lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 bottom-0 top-[3.75rem] z-40 flex flex-col border-t-2 border-ink bg-proof sm:top-[4.25rem] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="border-b-2 border-ink bg-ink px-5 py-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mark">
              Run sheet · select plate
            </span>
          </div>
          <div className="flex flex-1 flex-col gap-0 overflow-y-auto px-5 py-2 sm:py-3">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b-2 border-ink/15 py-4 font-display text-2xl font-extrabold text-ink sm:py-5 sm:text-3xl"
              >
                <span>{l.label}</span>
                <span className="font-mono text-xs text-signal">0{i + 1}</span>
              </a>
            ))}
          </div>
          <div className="border-t-2 border-ink bg-proof-soft p-4 sm:p-5">
            <a href="#contact" onClick={() => setOpen(false)} className="btn-signal w-full">
              Start a Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
