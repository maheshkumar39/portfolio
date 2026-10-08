import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-x-clip border-t-2 border-ink bg-proof">
      <div className="border-b-2 border-ink bg-ink">
        <div className="page-pad flex flex-col gap-1 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-proof/50 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2 sm:tracking-[0.18em]">
          <span className="truncate">Colophon · Syne / Outfit / IBM Plex Mono</span>
          <span className="text-mark">SHIP MARK · plates 01–06</span>
        </div>
      </div>

      <div className="page-pad flex flex-col items-center justify-between gap-5 py-8 sm:gap-6 sm:py-10 md:flex-row">
        <a href="#hero" className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-ink bg-signal font-display text-xs font-extrabold text-ink shadow-stamp-sm">
            MK
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-ink">
            MAHESH<span className="text-signal">.</span>
          </span>
        </a>

        <p className="max-w-xs text-center font-mono text-[10px] uppercase tracking-[0.12em] text-mute sm:max-w-none sm:text-[11px] sm:tracking-[0.14em]">
          Designed to ship · Mahesh Kumar · © {year}
        </p>

        <div className="flex items-center gap-2">
          {[
            { icon: Github, href: 'https://github.com/maheshkumar39', label: 'GitHub' },
            {
              icon: Linkedin,
              href: 'https://linkedin.com/in/mahesh-kumar-912828209',
              label: 'LinkedIn',
            },
            { icon: Mail, href: 'mailto:maheshkprem@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center border-2 border-ink text-ink shadow-stamp-sm transition-colors hover:bg-ink hover:text-proof"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
