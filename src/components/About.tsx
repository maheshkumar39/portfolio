import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { useSectionActive } from '../hooks/useSectionActive';
import { useCountUp } from '../hooks/useCountUp';
import SectionLabel from './SectionLabel';
import CropMarks from './CropMarks';

const stats = [
  { value: 1, suffix: '+', label: 'Years' },
  { value: 5, suffix: '+', label: 'Apps' },
  { value: 3, suffix: '', label: 'Domains' },
  { value: 100, suffix: '%', label: 'Focus' },
];

const process = [
  {
    step: '01',
    title: 'Discover',
    description: 'Clarify user pain, business goals, and constraints before writing code.',
    ink: 'bg-signal',
  },
  {
    step: '02',
    title: 'Build',
    description: 'Ship fast with scalable architecture, reusable components, and clean state.',
    ink: 'bg-process',
  },
  {
    step: '03',
    title: 'Refine',
    description: 'Measure performance, cut UX friction, optimize for retention and conversion.',
    ink: 'bg-mark',
  },
];

const interests = [
  'Emerging Tech',
  'UI/UX Design',
  'Open Source',
  'Personal Projects',
  'New Languages',
  'Gaming',
];

function StatCard({
  value,
  suffix,
  label,
  enabled,
  delayMs,
}: {
  value: number;
  suffix: string;
  label: string;
  enabled: boolean;
  delayMs: number;
}) {
  const countRef = useCountUp(value, enabled, 1100 + delayMs);
  return (
    <div
      className={`stat-punch min-w-0 bg-proof-soft p-3 sm:border-2 sm:border-ink sm:p-4 sm:shadow-stamp-sm ${
        enabled ? 'is-live' : ''
      }`}
      style={{ animationDelay: `${delayMs}ms` }}
      data-cursor="hot"
    >
      <div className="font-display text-xl font-extrabold tabular-nums text-ink sm:text-3xl">
        <span ref={countRef}>0</span>
        {suffix}
      </div>
      <div className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-mute sm:text-[10px] sm:tracking-[0.16em]">
        {label}
      </div>
    </div>
  );
}

export default function About() {
  const { ref, visible } = useInView();
  const { ref: railRef, active: sequenceLive } = useSectionActive<HTMLDivElement>();
  const [hotStep, setHotStep] = useState(0);

  useEffect(() => {
    if (!sequenceLive) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lite =
      window.matchMedia('(max-width: 1023px)').matches ||
      window.matchMedia('(pointer: coarse)').matches;
    if (reduce || lite) return;

    const id = window.setInterval(() => {
      setHotStep((s) => (s + 1) % 3);
    }, 2400);
    return () => window.clearInterval(id);
  }, [sequenceLive]);

  return (
    <section id="about" className="relative overflow-x-clip border-b-2 border-ink bg-proof py-12 sm:py-20 md:py-28">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 max-w-sm halftone opacity-30 sm:block" aria-hidden="true" />

      <div ref={ref} className={`page-pad relative ${visible ? 'reveal is-visible' : 'reveal'}`}>
        <SectionLabel mark="Plate 02">The story</SectionLabel>

        <div className="mt-5 grid gap-8 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10 xl:gap-14">
          <div className="min-w-0">
            <h2
              className="mobile-spine font-display text-[clamp(1.65rem,7vw,3.75rem)] font-extrabold leading-[0.95] tracking-tight text-ink"
              data-plate="02"
            >
              Why teams trust me
              <span className="block text-signal">to ship.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-mute sm:mt-5 sm:max-w-md sm:text-lg">
              Full-stack and React Native — focused on faster launches, clearer UX, and systems that hold up in production.
            </p>

            {/* Stats register — one sheet, 4 cells */}
            <div className="mt-6 grid grid-cols-4 gap-px overflow-hidden border-2 border-ink bg-ink sm:mt-8 sm:grid-cols-2 sm:gap-3 sm:border-0 sm:bg-transparent">
              {stats.map((stat, i) => (
                <StatCard key={stat.label} {...stat} enabled={visible} delayMs={i * 90} />
              ))}
            </div>
          </div>

          <div className="min-w-0 space-y-5">
            <div className="relative overflow-hidden border-2 border-ink bg-proof-soft p-4 sm:p-7 md:p-8 sm:shadow-stamp">
              <CropMarks draw={visible} className="hidden opacity-50 sm:block" />
              <div className="relative z-[1]">
                <div className="mb-3 inline-block max-w-full bg-process px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-proof sm:mb-4 sm:px-3 sm:tracking-widest sm:text-[10px]">
                  COMSATS · B.S. SE
                </div>
                <h3 className="font-display text-lg font-bold text-ink sm:text-2xl md:text-3xl">
                  Product thinking meets engineering craft.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mute sm:mt-4 sm:text-base">
                  Real estate, fintech, EdTech — where business goals and UX both have to win. TypeScript, React Native, React, Node, Firebase, Supabase.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mute sm:mt-3 sm:text-base">
                  Clean architecture, smooth interactions, iteration from real feedback.
                </p>
              </div>
            </div>

            <div ref={railRef}>
              <div className="mb-3 font-mono text-[9px] uppercase tracking-wider text-mute sm:text-[10px] sm:tracking-[0.18em]">
                Press sequence
              </div>

              {/* Mobile: vertical spine — reads as one print column */}
              <div className="mobile-process sm:hidden">
                {process.map((step) => (
                  <div key={step.title} className="mobile-process-step">
                    <div>
                      <span className={`mb-2 block h-2.5 w-2.5 ${step.ink}`} aria-hidden="true" />
                      <span className="font-mono text-[10px] text-mark">{step.step}</span>
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-base font-bold">{step.title}</div>
                      <p className="mt-1 text-xs leading-relaxed text-proof/65">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop rail */}
              <div
                className={`press-rail relative hidden gap-0 border-2 border-ink sm:grid sm:grid-cols-3 ${
                  sequenceLive ? '' : 'is-asleep'
                }`}
              >
                <div
                  className="press-carriage"
                  style={{ transform: `translate3d(${hotStep * 100}%, 0, 0)` }}
                  aria-hidden="true"
                />
                {process.map((step, i) => (
                  <div
                    key={step.title}
                    className={`press-cell relative z-[1] min-w-0 bg-ink p-4 text-proof ${
                      hotStep === i ? 'is-hot bg-ink-soft' : ''
                    } ${i < process.length - 1 ? 'sm:border-r-2 sm:border-proof/20' : ''}`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2.5 w-2.5 shrink-0 transition-transform duration-300 ${step.ink} ${
                          hotStep === i ? 'scale-125' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[10px] text-mark">{step.step}</span>
                    </div>
                    <div className="mt-2 font-display text-lg font-bold">{step.title}</div>
                    <p className="mt-2 text-sm leading-relaxed text-proof/65">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 font-mono text-[9px] uppercase tracking-wider text-mute sm:mb-3 sm:text-[10px]">
                Side stamps
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {interests.map((item) => (
                  <span
                    key={item}
                    className="border-2 border-ink bg-proof-soft px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-ink sm:px-3 sm:py-1.5 sm:text-[11px] sm:shadow-stamp-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
              {[
                { lang: 'English', level: 'Professional' },
                { lang: 'Urdu', level: 'Full professional' },
              ].map((item) => (
                <div
                  key={item.lang}
                  className="flex min-w-0 items-center justify-between gap-3 border-2 border-ink bg-proof-soft px-3 py-2.5 sm:px-4 sm:py-3 sm:shadow-stamp-sm"
                >
                  <span className="font-display text-sm font-bold text-ink sm:text-base">{item.lang}</span>
                  <span className="shrink-0 font-mono text-[8px] uppercase tracking-wider text-process sm:text-[10px]">
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
