import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import SectionLabel from './SectionLabel';
import CropMarks from './CropMarks';

const jobs = [
  {
    folio: '01',
    name: 'Aqark Syria',
    subtitle: 'Real Estate — Saudi Market',
    tone: 'signal' as const,
    points: [
      'Architected a full-featured real estate mobile app with property search, filtering, and agent contact.',
      'Map-based discovery with React Native Maps for accurate location browsing.',
      'Arabic/English multilingual support with RTL layout for the Saudi market.',
      'REST APIs for live listings, auth, and push notifications.',
      'Performance work via lazy loading, memoization, and Redux state management.',
    ],
  },
  {
    folio: '02',
    name: 'Hysab Kytab',
    subtitle: 'Expense Tracker — Fintech',
    tone: 'process' as const,
    points: [
      'Personal finance app with real-time balance monitoring and budget goals.',
      'Travel Mode — auto-converts expenses via live exchange rate APIs.',
      'Dashboards with monthly and category-wise expense visualizations.',
      'Firebase Firestore for real-time sync with offline support.',
      'Firebase Auth — email/password and Google Sign-In.',
    ],
  },
  {
    folio: '03',
    name: 'Academic Mobile App',
    subtitle: 'Internal EdTech Platform',
    tone: 'mark' as const,
    points: [
      'Built and optimized responsive UIs across Android and iOS.',
      'Collaborated with backend and QA on cross-device compatibility.',
      'Production experience integrating Firebase services and REST APIs.',
    ],
  },
];

const toneClasses = {
  signal: 'bg-signal text-ink border-signal',
  process: 'bg-process text-proof border-process',
  mark: 'bg-mark text-ink border-mark',
};

export default function Experience() {
  const { ref, visible } = useInView();
  const [activeJob, setActiveJob] = useState(0);
  const [folioDir, setFolioDir] = useState<'next' | 'prev'>('next');
  const active = jobs[activeJob];

  const selectJob = (i: number) => {
    setFolioDir(i >= activeJob ? 'next' : 'prev');
    setActiveJob(i);
  };

  return (
    <section id="experience" className="relative overflow-x-clip border-b-2 border-ink bg-proof py-12 sm:py-20 md:py-28">
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 max-w-xs halftone opacity-25 lg:block" aria-hidden="true" />

      <div ref={ref} className="page-pad relative">
        <div className={visible ? 'reveal is-visible' : 'reveal'}>
          <SectionLabel mark="Plate 04">Work trail</SectionLabel>
          <h2
            className="mobile-spine mt-4 font-display text-[clamp(1.65rem,7vw,3.75rem)] font-extrabold leading-[0.95] tracking-tight text-ink"
            data-plate="04"
          >
            Job tickets —
            <span className="text-process"> signed & shipped.</span>
          </h2>
        </div>

        <div className="mt-6 sm:mt-10">
          <div
            className={`relative overflow-hidden border-2 border-ink bg-ink p-4 text-proof sm:p-7 md:p-8 sm:shadow-stamp ${
              visible ? 'reveal-plate is-visible' : 'reveal-plate'
            }`}
            style={{ ['--press-delay']: '80ms' } as React.CSSProperties}
          >
            <CropMarks tone="mark" className="hidden sm:block" />

            <div className="relative z-[1] flex flex-col gap-4 lg:flex-row lg:items-stretch lg:justify-between lg:gap-6">
              <div className="min-w-0 flex-1">
                <div className="inline-flex max-w-full items-center gap-2 border-2 border-mark bg-mark px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-ink sm:px-3 sm:text-[10px]">
                  <span className="h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                  Active ticket
                </div>
                <div className="mt-3 font-mono text-[9px] uppercase tracking-wider text-proof/45 sm:mt-5 sm:text-[10px]">
                  Position / Employer
                </div>
                <h3 className="mt-1 font-display text-[clamp(1.25rem,5.5vw,2.35rem)] font-extrabold leading-[1.05]">
                  React Native Developer
                </h3>
                <p className="mt-1.5 text-sm text-signal sm:mt-2 sm:text-lg">Codify Pvt. Ltd.</p>
              </div>

              <div className="grid w-full shrink-0 grid-cols-2 gap-px border-2 border-proof/25 bg-proof/25 sm:max-w-xs lg:w-auto lg:min-w-[15rem]">
                {[
                  { k: 'Opened', v: '04 / 2025' },
                  { k: 'Status', v: 'Present' },
                  { k: 'Shop', v: 'Islamabad' },
                  { k: 'Dept', v: 'Mobile' },
                ].map((cell) => (
                  <div key={cell.k} className="min-w-0 bg-ink-soft px-2.5 py-2 sm:px-4 sm:py-3">
                    <div className="font-mono text-[8px] uppercase tracking-wider text-proof/40 sm:text-[9px]">
                      {cell.k}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-proof sm:mt-1 sm:text-sm">{cell.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className={`mt-6 sm:mt-8 ${visible ? 'reveal is-visible' : 'reveal'}`}
          style={{ ['--press-delay']: '140ms' } as React.CSSProperties}
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="min-w-0 font-mono text-[9px] uppercase tracking-wider text-mute sm:text-[10px]">
              Select folio
            </span>
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-mute sm:text-[10px]">
              {String(activeJob + 1).padStart(2, '0')} / {String(jobs.length).padStart(2, '0')}
            </span>
          </div>

          {/* Equal 3-up tabs — fits phone, no sideways scroll */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2" role="tablist" aria-label="Projects at Codify">
            {jobs.map((job, i) => (
              <button
                key={job.name}
                type="button"
                role="tab"
                aria-selected={activeJob === i}
                onClick={() => selectJob(i)}
                className={`folio-tab min-w-0 border-2 px-1.5 py-2.5 text-center transition-colors sm:px-4 sm:py-4 sm:text-left ${
                  activeJob === i
                    ? `is-selected ${toneClasses[job.tone]} sm:shadow-stamp-sm`
                    : 'border-ink bg-proof-soft text-mute'
                }`}
              >
                <span className="block font-mono text-[8px] uppercase tracking-wider opacity-70 sm:text-[10px]">
                  {job.folio}
                </span>
                <span className="mt-1 block truncate font-display text-[11px] font-bold leading-tight sm:mt-1.5 sm:text-lg">
                  {job.name.split(' ')[0]}
                </span>
                <span className="mt-0.5 hidden truncate font-mono text-[10px] uppercase tracking-wider sm:block">
                  {job.subtitle.includes(' — ') ? job.subtitle.split(' — ')[1] : job.subtitle}
                </span>
              </button>
            ))}
          </div>

          <div
            className={`relative mt-3 overflow-hidden border-2 border-ink bg-proof-soft p-4 sm:mt-3 sm:p-6 md:p-8 sm:shadow-stamp-sm ${
              folioDir === 'next' ? 'folio-swap-next' : 'folio-swap-prev'
            }`}
            role="tabpanel"
            key={active.name}
          >
            <CropMarks draw className="hidden opacity-40 sm:block" />
            <div className="relative z-[1] min-w-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="border-2 border-ink bg-ink px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-mark sm:text-[10px]">
                  Spec {active.folio}
                </span>
                <h4 className="font-display text-lg font-bold text-ink sm:text-2xl">{active.name}</h4>
                <span className="w-full font-mono text-[9px] uppercase tracking-wider text-process sm:w-auto sm:text-[11px]">
                  {active.subtitle}
                </span>
              </div>
              <ol className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-3">
                {active.points.map((point, i) => (
                  <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-mute md:text-base">
                    <span className="mt-0.5 shrink-0 font-mono text-[10px] tabular-nums text-signal">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">{point}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12">
          <div
            className={`relative overflow-hidden border-2 border-ink bg-proof-soft p-4 sm:p-7 md:p-8 sm:shadow-stamp-sm ${
              visible ? 'reveal is-visible' : 'reveal'
            }`}
            style={{ ['--press-delay']: '200ms' } as React.CSSProperties}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-[9px] uppercase tracking-wider text-mute sm:text-[10px]">
                Education ticket
              </div>
              <span className="border-2 border-process px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-process sm:px-2.5 sm:text-[10px]">
                Certified
              </span>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold text-ink sm:text-2xl md:text-3xl">
                  B.S. Software Engineering
                </h3>
                <p className="mt-1 text-sm text-process sm:text-base">COMSATS University Islamabad</p>
              </div>
              <div className="grid w-full grid-cols-2 gap-px border-2 border-ink bg-ink sm:w-auto sm:min-w-[14rem]">
                <div className="min-w-0 bg-proof-soft px-2.5 py-2 sm:px-3 sm:py-2.5">
                  <div className="font-mono text-[8px] uppercase tracking-wider text-mute sm:text-[9px]">Term</div>
                  <div className="mt-0.5 font-mono text-[10px] text-ink sm:text-xs">2021 – 02/2025</div>
                </div>
                <div className="min-w-0 bg-proof-soft px-2.5 py-2 sm:px-3 sm:py-2.5">
                  <div className="font-mono text-[8px] uppercase tracking-wider text-mute sm:text-[9px]">Shop</div>
                  <div className="mt-0.5 font-mono text-[10px] text-ink sm:text-xs">Islamabad</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
