import { useEffect, useRef } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import CropMarks from './CropMarks';
import { useFitText } from '../hooks/useFitText';
import { useSectionActive } from '../hooks/useSectionActive';

const socials = [
  { icon: Github, href: 'https://github.com/maheshkumar39', label: 'GitHub' },
  {
    icon: Linkedin,
    href: 'https://linkedin.com/in/mahesh-kumar-912828209',
    label: 'LinkedIn',
  },
  { icon: Mail, href: 'mailto:maheshkprem@gmail.com', label: 'Email' },
];

export default function Hero() {
  const nameRef = useFitText(96, 30);
  const surnameRef = useFitText(68, 24);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const { ref: heroActiveRef, active: heroLive } = useSectionActive('0px');

  useEffect(() => {
    const track = marqueeRef.current;
    if (!track) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lite =
      window.matchMedia('(max-width: 1023px)').matches ||
      window.matchMedia('(pointer: coarse)').matches;
    if (reduce) {
      track.style.animationPlayState = 'paused';
      return;
    }
    if (lite) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        track.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
      },
      { rootMargin: '80px' }
    );
    obs.observe(track);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="hero"
      ref={heroActiveRef}
      className="relative overflow-x-clip bg-proof pt-[4.5rem]"
    >
      <div className="pointer-events-none absolute inset-0 grid-proof opacity-40 lg:opacity-50" aria-hidden="true" />

      {/* ── Mobile print roll: photo plate → ink type → actions ── */}
      <div className="relative lg:hidden">
        {/* Plate: image only — no text fighting the crop */}
        <div className="relative h-[52svh] min-h-[18rem] max-h-[28rem] w-full overflow-hidden border-b-2 border-ink">
          <img
            src="/assets/profile-pic/profile.jpg"
            alt="Mahesh Kumar"
            width={1200}
            height={1500}
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/20" />
          <div className="absolute left-3 top-3 flex gap-2">
            <span className="border-2 border-proof bg-proof px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-ink">
              01
            </span>
            <span className="border-2 border-signal bg-signal px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-ink">
              Live
            </span>
          </div>
          <div className="absolute bottom-3 right-3 border-2 border-proof/80 bg-ink/80 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-proof">
            Built to ship
          </div>
        </div>

        {/* Type band — full-bleed ink, wraps cleanly */}
        <div className="border-b-2 border-ink bg-ink px-4 py-6 text-proof">
          <div className="mb-4 inline-flex items-center gap-2 border-2 border-mark bg-mark px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-ink">
            <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
            Islamabad · RN
          </div>

          <h1 className="mobile-spine font-display font-extrabold leading-[0.9] tracking-tight" data-plate="01">
            <span className="block text-[clamp(2.5rem,13vw,3.75rem)] text-proof">
              MAHESH
              <span className="text-signal">.</span>
            </span>
            <span className="mt-1 block text-[clamp(1.85rem,10vw,2.75rem)] text-process">KUMAR</span>
          </h1>

          <p className="mt-4 max-w-[22rem] text-[0.95rem] leading-relaxed text-proof/70">
            React Native & web products that move business metrics — not just pixels.
          </p>
        </div>

        {/* Action ticket */}
        <div className="border-b-2 border-ink bg-proof px-4 py-5">
          <div className="grid grid-cols-1 gap-2.5">
            <a href="#projects" className="btn-signal w-full justify-center !px-4 !py-3.5 !text-xs">
              View Case Studies
              <ArrowRight size={15} />
            </a>
            <a
              href="/assets/FullStack React Native Developer.pdf"
              download
              className="btn-ghost w-full justify-center !px-4 !py-3.5 !text-xs"
            >
              <Download size={15} />
              Resume
            </a>
          </div>
          <div className="mt-4 flex items-center gap-2.5">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center border-2 border-ink bg-proof-soft text-ink"
              >
                <Icon size={16} />
              </a>
            ))}
            <span className="ml-1 min-w-0 font-mono text-[9px] uppercase tracking-wider text-mute">
              Product · Full stack
            </span>
          </div>
        </div>
      </div>

      {/* ── Desktop split ── */}
      <div className="relative mx-auto hidden w-full max-w-7xl lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:flex-row lg:pr-8 xl:pr-28 2xl:pr-36">
        <div className="relative z-10 flex w-1/2 min-w-0 flex-col justify-center px-8 py-12 xl:px-10 xl:py-14">
          <CropMarks />

          <div className="mb-5 inline-flex max-w-full animate-stamp-in items-center gap-2 border-2 border-ink bg-mark px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink opacity-0 shadow-stamp-sm [animation-delay:80ms] [animation-fill-mode:forwards]">
            <span className="h-2 w-2 shrink-0 animate-ink-pulse bg-signal" aria-hidden="true" />
            <span className="truncate">Press open · Islamabad</span>
          </div>

          <h1 className="w-full min-w-0 animate-stamp-in opacity-0 [animation-delay:160ms] [animation-fill-mode:forwards]">
            <span className="block w-full min-w-0 overflow-x-clip overflow-y-visible py-1">
              <span
                ref={nameRef}
                className="misreg register-live hero-name font-display font-extrabold leading-[0.9] tracking-tight text-ink"
                data-text="MAHESH"
              >
                MAHESH
              </span>
            </span>
            <span className="mt-1 block w-full min-w-0 overflow-x-clip">
              <span
                ref={surnameRef}
                className="hero-surname font-display font-extrabold leading-[0.92] tracking-tight text-process"
              >
                KUMAR
              </span>
            </span>
          </h1>

          <p className="mt-5 max-w-md animate-stamp-in text-lg leading-relaxed text-mute opacity-0 [animation-delay:320ms] [animation-fill-mode:forwards]">
            I ship React Native and web products that move business metrics — not just pixels.
          </p>

          <div className="mt-7 flex w-full animate-stamp-in flex-row flex-wrap gap-3 opacity-0 [animation-delay:420ms] [animation-fill-mode:forwards]">
            <a
              href="#projects"
              data-magnetic
              data-magnetic-strength="0.14"
              className="btn-signal magnetic press-hover"
            >
              View Case Studies
              <ArrowRight size={16} />
            </a>
            <a
              href="/assets/FullStack React Native Developer.pdf"
              download
              data-magnetic
              data-magnetic-strength="0.12"
              className="btn-ghost magnetic press-hover"
            >
              <Download size={16} />
              Resume
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 animate-stamp-in opacity-0 [animation-delay:520ms] [animation-fill-mode:forwards]">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={label}
                className="press-hover flex h-11 w-11 shrink-0 items-center justify-center border-2 border-ink bg-proof-soft text-ink transition-colors hover:bg-ink hover:text-proof"
              >
                <Icon size={18} />
              </a>
            ))}
            <span className="ml-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
              RN · Product · Full stack
            </span>
          </div>
        </div>

        <div className="relative z-0 min-h-[calc(100svh-4.5rem)] w-[min(50%,28rem)] shrink-0 overflow-hidden border-l-2 border-ink lg:max-w-none lg:flex-1 2xl:w-1/2">
          <img
            src="/assets/profile-pic/profile.jpg"
            alt=""
            width={1200}
            height={1500}
            decoding="async"
            className="press-photo absolute inset-0 h-full w-full object-cover object-[center_20%]"
            aria-hidden="true"
          />
          <div
            className={`cylinder-sweep ${heroLive ? 'is-live' : 'is-asleep'}`}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-8">
            <div className="min-w-0 animate-stamp-in opacity-0 [animation-delay:520ms] [animation-fill-mode:forwards]">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-proof/70">
                Plate · 01
              </div>
              <div className="mt-0.5 truncate font-display text-3xl font-bold text-proof 2xl:text-4xl">
                Built to ship.
              </div>
            </div>
            <span className="shrink-0 animate-stamp-in border-2 border-proof bg-proof px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink opacity-0 [animation-delay:620ms] [animation-fill-mode:forwards]">
              Live
            </span>
          </div>
        </div>
      </div>

      <div
        className="relative z-10 overflow-hidden border-y-2 border-ink bg-ink py-2.5 text-proof sm:py-3"
        aria-hidden="true"
      >
        <div
          ref={marqueeRef}
          className="flex w-max animate-marquee gap-8 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] sm:gap-10 sm:text-xs sm:tracking-[0.28em]"
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-3 sm:gap-10 sm:px-4">
              {[
                'React Native',
                'Product Thinking',
                'TypeScript',
                'Firebase',
                'Supabase',
                'Cross-Platform',
                'Performance',
                'Ship Fast',
              ].map((item) => (
                <span key={`${i}-${item}`} className="flex items-center gap-8 sm:gap-10">
                  <span>{item}</span>
                  <span className="text-signal">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
