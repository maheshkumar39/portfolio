import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Home,
  Images,
  Leaf,
  X,
} from 'lucide-react';
import { useInView } from '../hooks/useInView';
import SectionLabel from './SectionLabel';
import CropMarks from './CropMarks';
import { startLenis, stopLenis } from '../lib/lenis';

function GithubMark({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const workProjects = [
  {
    icon: Home,
    edition: '01',
    title: 'Aqark Syria',
    category: 'Real Estate Platform',
    domain: 'Saudi Market',
    description:
      'Mobile real estate platform for Saudi users — listing discovery and agent communication.',
    challenge: 'Users struggled to discover relevant properties across language and location barriers.',
    impact: 'Map-first flow plus Arabic/English support for broader adoption.',
    image: '/assets/mocupimage-for-all-projects/aqark.png',
    screens: [
      '/assets/realstate-app-snapshots/WhatsApp Image 2026-04-29 at 12.47.03 PM-portrait.png',
      '/assets/realstate-app-snapshots/WhatsApp Image 2026-04-29 at 12.47.04 PM (1)-portrait.png',
      '/assets/realstate-app-snapshots/WhatsApp Image 2026-04-29 at 12.47.04 PM (2)-portrait.png',
      '/assets/realstate-app-snapshots/WhatsApp Image 2026-04-29 at 12.47.04 PM-portrait.png',
      '/assets/realstate-app-snapshots/WhatsApp Image 2026-04-29 at 12.47.05 PM-portrait.png',
      '/assets/realstate-app-snapshots/WhatsApp Image 2026-04-29 at 12.47.06 PM (1)-portrait.png',
      '/assets/realstate-app-snapshots/WhatsApp Image 2026-04-29 at 12.47.06 PM-portrait.png',
    ],
    tags: ['React Native', 'Redux', 'Maps API', 'REST API', 'RTL'],
    accent: 'bg-signal',
    featured: true,
  },
  {
    icon: DollarSign,
    edition: '02',
    title: 'Hysab Kytab',
    category: 'Expense Tracker',
    domain: 'Fintech',
    description: 'Personal finance with budgeting, analytics, and travel-aware expense tracking.',
    challenge: 'Users needed clear money insights and multi-currency tracking while traveling.',
    impact: 'Instant conversion and category-level visibility for confident spending.',
    image: '/assets/mocupimage-for-all-projects/hysabkytab.png',
    screens: [
      '/assets/expensetracker-app-snapshots/WhatsApp Image 2026-04-29 at 12.52.27 PM-portrait.png',
      '/assets/expensetracker-app-snapshots/WhatsApp Image 2026-04-29 at 12.52.28 PM (1)-portrait.png',
      '/assets/expensetracker-app-snapshots/WhatsApp Image 2026-04-29 at 12.52.28 PM (2)-portrait.png',
      '/assets/expensetracker-app-snapshots/WhatsApp Image 2026-04-29 at 12.52.28 PM-portrait.png',
      '/assets/expensetracker-app-snapshots/WhatsApp Image 2026-04-29 at 12.52.29 PM (1)-portrait.png',
      '/assets/expensetracker-app-snapshots/WhatsApp Image 2026-04-29 at 12.52.29 PM (2)-portrait.png',
      '/assets/expensetracker-app-snapshots/WhatsApp Image 2026-04-29 at 12.52.29 PM-portrait.png',
      '/assets/expensetracker-app-snapshots/WhatsApp Image 2026-04-29 at 12.52.30 PM (1)-portrait.png',
      '/assets/expensetracker-app-snapshots/WhatsApp Image 2026-04-29 at 12.52.30 PM-portrait.png',
    ],
    tags: ['React Native', 'Firebase', 'Exchange Rate API', 'Charts'],
    accent: 'bg-process',
    featured: false,
  },
  {
    icon: BookOpen,
    edition: '03',
    title: 'Academic App',
    category: 'Mobile Platform',
    domain: 'EdTech',
    description: 'Cross-platform education app with responsive UX and integrated cloud services.',
    challenge: 'Consistent experience across devices and unstable networks.',
    impact: 'Smoother student experience with optimized UI and reliable sync.',
    image: '/assets/mocupimage-for-all-projects/EduConnect.png',
    tags: ['React Native', 'Firebase', 'REST API', 'Cross-Platform'],
    accent: 'bg-mark',
    featured: false,
  },
];

const personalProjects = [
  {
    icon: Leaf,
    edition: 'P-01',
    title: 'PlantPal',
    category: 'Plant Care & Community',
    description: 'Plant-care super app combining AI diagnosis, community support, and e-commerce.',
    challenge: 'One place for diagnosis, care reminders, and trusted product recommendations.',
    impact: 'Unified journey from plant scan to recovery plan and purchase.',
    image: '/assets/mocupimage-for-all-projects/plantpal.png',
    screens: [
      '/assets/plantpal-app-snapshots/WhatsApp Image 2026-04-29 at 12.58.13 PM (1)-portrait.png',
      '/assets/plantpal-app-snapshots/WhatsApp Image 2026-04-29 at 12.58.13 PM-portrait.png',
      '/assets/plantpal-app-snapshots/WhatsApp Image 2026-04-29 at 12.58.14 PM (1)-portrait.png',
      '/assets/plantpal-app-snapshots/WhatsApp Image 2026-04-29 at 12.58.14 PM (2)-portrait.png',
      '/assets/plantpal-app-snapshots/WhatsApp Image 2026-04-29 at 12.58.14 PM-portrait.png',
      '/assets/plantpal-app-snapshots/WhatsApp Image 2026-04-29 at 12.58.15 PM (1)-portrait.png',
      '/assets/plantpal-app-snapshots/WhatsApp Image 2026-04-29 at 12.58.15 PM (2)-portrait.png',
      '/assets/plantpal-app-snapshots/WhatsApp Image 2026-04-29 at 12.58.15 PM-portrait.png',
      '/assets/plantpal-app-snapshots/WhatsApp Image 2026-04-29 at 12.58.16 PM (1)-portrait.png',
      '/assets/plantpal-app-snapshots/WhatsApp Image 2026-04-29 at 12.58.16 PM-portrait.png',
    ],
    tags: ['React Native', 'Firebase', 'ML API', 'E-Commerce', 'Real-time Chat'],
    githubLink: 'https://github.com/maheshkumar39',
  },
];

function ScreensGallery({
  open,
  title,
  screens,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: {
  open: boolean;
  title: string;
  screens: string[];
  activeIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        setDirection('prev');
        onPrev();
      }
      if (e.key === 'ArrowRight') {
        setDirection('next');
        onNext();
      }
    };
    stopLenis();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onEsc);
    return () => {
      startLenis();
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onEsc);
    };
  }, [open, onClose, onPrev, onNext]);

  useEffect(() => {
    if (!open || isPaused || screens.length <= 1) return;
    const timer = window.setInterval(() => {
      setDirection('next');
      onNext();
    }, 2200);
    return () => window.clearInterval(timer);
  }, [open, isPaused, screens.length, onNext]);

  if (!open || screens.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[70] flex max-w-[100vw] items-center justify-center overflow-hidden" role="dialog" aria-modal="true" aria-label={`${title} press proofs`}>
      <div className="absolute inset-0 bg-ink/92" onClick={onClose} />
      <div className="relative flex h-full w-full max-w-[100vw] flex-col overflow-hidden bg-ink">
        <div className="relative z-10 flex items-center justify-between gap-3 border-b-2 border-mark bg-mark px-3 py-2.5 text-ink sm:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <span className="hidden shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.2em] sm:inline">
              Proof viewer
            </span>
            <span className="hidden h-3 w-px bg-ink/30 sm:block" aria-hidden="true" />
            <h3 className="truncate font-display text-sm font-bold sm:text-lg">{title}</h3>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden font-mono text-[10px] uppercase tracking-wider md:inline">
              {isPaused ? 'Hold' : 'Auto-advance'}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center border-2 border-ink bg-ink text-mark hover:bg-signal hover:text-ink"
              aria-label="Close gallery"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div
          className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 sm:p-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative max-h-full max-w-full border-2 border-proof/30 bg-ink-soft p-2 sm:p-5">
            <CropMarks tone="mark" />
            <img
              key={screens[activeIndex]}
              src={screens[activeIndex]}
              alt={`${title} screen ${activeIndex + 1}`}
              className={`relative z-[1] max-h-[calc(100dvh-9.5rem)] w-auto max-w-[min(88vw,26rem)] object-contain ${
                direction === 'next' ? 'animate-screen-enter-next' : 'animate-screen-enter-prev'
              }`}
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setDirection('prev');
              onPrev();
            }}
            className="absolute left-1.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border-2 border-proof/40 bg-ink text-proof hover:border-mark hover:text-mark sm:left-5 sm:h-11 sm:w-11"
            aria-label="Previous screen"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => {
              setDirection('next');
              onNext();
            }}
            className="absolute right-1.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border-2 border-proof/40 bg-ink text-proof hover:border-mark hover:text-mark sm:right-5 sm:h-11 sm:w-11"
            aria-label="Next screen"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-3 border-t-2 border-proof/20 px-3 py-3 font-mono text-[10px] text-proof/60 sm:px-6 sm:text-[11px]">
          <span className="uppercase tracking-[0.14em] sm:tracking-[0.16em]">
            Plate {String(activeIndex + 1).padStart(2, '0')} / {String(screens.length).padStart(2, '0')}
          </span>
          <span className="uppercase tracking-[0.14em] text-mark sm:tracking-[0.16em]">
            {isPaused ? 'Paused' : 'Running'}
          </span>
        </div>
      </div>
    </div>
  );
}

function ProofMeta({
  brief,
  result,
  resultTone = 'mark',
}: {
  brief: string;
  result: string;
  resultTone?: 'mark' | 'process';
}) {
  return (
    <div className="mt-4 grid gap-0 border-2 border-ink sm:grid-cols-2">
      <div className="border-b-2 border-ink p-3 sm:border-b-0 sm:border-r-2">
        <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-mute">Brief</div>
        <p className="mt-1.5 text-xs leading-relaxed text-ink/85 sm:text-sm">{brief}</p>
      </div>
      <div className={`p-3 ${resultTone === 'process' ? 'bg-process text-proof' : 'bg-mark/40 text-ink'}`}>
        <div
          className={`font-mono text-[9px] uppercase tracking-[0.18em] ${
            resultTone === 'process' ? 'text-mark' : 'text-ink'
          }`}
        >
          Press result
        </div>
        <p className="mt-1.5 text-xs leading-relaxed sm:text-sm">{result}</p>
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, visible } = useInView();
  const [gallery, setGallery] = useState<{ title: string; screens: string[] } | null>(null);
  const [activeScreen, setActiveScreen] = useState(0);

  const featured = workProjects.find((p) => p.featured) ?? workProjects[0];
  const rest = workProjects.filter((p) => p !== featured);

  const openGallery = (title: string, screens: string[]) => {
    setGallery({ title, screens });
    setActiveScreen(0);
  };

  const closeGallery = () => setGallery(null);
  const prevScreen = () => {
    if (!gallery) return;
    setActiveScreen((idx) => (idx === 0 ? gallery.screens.length - 1 : idx - 1));
  };
  const nextScreen = () => {
    if (!gallery) return;
    setActiveScreen((idx) => (idx + 1) % gallery.screens.length);
  };

  return (
    <section id="projects" className="relative overflow-x-clip border-b-2 border-ink bg-proof py-12 sm:py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 halftone opacity-[0.18]" aria-hidden="true" />

      <div ref={ref} className="page-pad relative">
        <div className={visible ? 'reveal is-visible' : 'reveal'}>
          <SectionLabel mark="Plate 05">Selected work</SectionLabel>
          <h2
            className="mobile-spine mt-4 max-w-2xl font-display text-[clamp(1.65rem,7vw,3.75rem)] font-extrabold leading-[0.95] tracking-tight text-ink"
            data-plate="05"
          >
            Editions with
            <span className="text-signal"> real context.</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm text-mute sm:mt-5 sm:text-base">
            Problem space, decisions, and the user value I optimized for.
          </p>
        </div>

        <div
          className={`mt-6 flex items-center gap-2 sm:mt-10 sm:gap-3 ${visible ? 'reveal is-visible' : 'reveal'}`}
          style={{ ['--press-delay']: '60ms' } as React.CSSProperties}
        >
          <div className="h-0.5 min-w-0 flex-1 bg-ink" />
          <span className="shrink-0 font-mono text-[8px] uppercase tracking-wider text-mute sm:text-[10px]">
            3 editions
          </span>
          <div className="h-0.5 min-w-0 flex-1 bg-ink" />
        </div>

        <div className="mt-5 sm:mt-6">
          <article
            data-cursor="hot"
            className={`grid min-w-0 overflow-hidden border-2 border-ink bg-proof-soft sm:shadow-stamp lg:grid-cols-2 ${
              visible ? 'reveal-plate is-visible' : 'reveal-plate'
            }`}
            style={{ ['--press-delay']: '100ms' } as React.CSSProperties}
          >
          {/* Image plate — clean on mobile, title lives in the copy block */}
          <div className="relative aspect-[4/3] border-b-2 border-ink bg-proof-dim/40 sm:aspect-auto sm:min-h-[300px] lg:min-h-[440px] lg:border-b-0 lg:border-r-2">
            <CropMarks tone="ink" draw={visible} className="z-10 hidden opacity-50 sm:block" />
            <img
              src={featured.image}
              alt={featured.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top lg:object-contain lg:p-6"
            />
            <div className="absolute left-3 top-3 z-10 border-2 border-ink bg-proof px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-ink sm:left-4 sm:top-4 sm:px-2.5 sm:text-[10px] sm:shadow-stamp-sm">
              Ed. {featured.edition}
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-center p-4 sm:p-8 lg:p-10">
            <div className="font-mono text-[9px] uppercase tracking-wider text-mute sm:text-[10px] sm:tracking-[0.18em]">
              Lead · {featured.category}
            </div>
            <h3 className="mt-1.5 font-display text-[clamp(1.35rem,6vw,2.75rem)] font-extrabold leading-[1.05] tracking-tight text-ink">
              <span className="misreg" data-text={featured.title}>
                {featured.title}
              </span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mute sm:mt-4 sm:text-base">{featured.description}</p>

            <ProofMeta brief={featured.challenge} result={featured.impact} />

            <div className="mt-5 flex flex-wrap gap-1.5">
              {featured.tags.map((tag) => (
                <span
                  key={tag}
                  className="border-2 border-ink bg-proof px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>

            {'screens' in featured && featured.screens && featured.screens.length > 0 && (
              <button
                type="button"
                onClick={() => openGallery(featured.title, featured.screens as string[])}
                data-magnetic
                data-magnetic-strength="0.12"
                className="btn-signal magnetic mt-5 w-full justify-center !px-4 !py-3 text-xs sm:mt-6 sm:w-fit"
              >
                <Images size={14} />
                View press proofs
              </button>
            )}
          </div>
          </article>
        </div>

        <div className="mt-4 grid gap-3 sm:mt-5 sm:gap-4 md:grid-cols-2 md:gap-5">
          {rest.map((project, index) => {
            return (
              <div key={project.title} className="min-w-0">
                <article
                  data-cursor="hot"
                  className={`group flex h-full min-w-0 flex-col overflow-hidden border-2 border-ink bg-proof-soft sm:shadow-stamp-sm sm:transition-transform sm:hover:-translate-y-0.5 sm:hover:shadow-stamp ${
                    visible ? 'reveal is-visible' : 'reveal'
                  }`}
                  style={{ ['--press-delay']: `${160 + index * 80}ms` } as React.CSSProperties}
                >
                  <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-ink bg-proof-dim/40 sm:aspect-[16/11]">
                    <CropMarks tone="ink" draw={visible} className="z-10 opacity-40" />
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] sm:object-contain sm:p-4"
                    />
                    <div className="absolute left-3 top-3 z-10 border-2 border-ink bg-proof px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                      Ed. {project.edition}
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                    <div className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-mute sm:tracking-[0.16em]">
                      {project.domain} · {project.category}
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{project.description}</p>

                    <ProofMeta brief={project.challenge} result={project.impact} />

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-ink/25 px-2 py-0.5 font-mono text-[10px] text-mute"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {'screens' in project && project.screens && project.screens.length > 0 && (
                      <button
                        type="button"
                        onClick={() => openGallery(project.title, project.screens as string[])}
                        className="btn-ghost mt-5 w-fit max-w-full !px-4 !py-2 text-xs"
                      >
                        <Images size={14} />
                        Press proofs
                      </button>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-12 flex items-center gap-2 sm:mt-14 sm:gap-3 ${visible ? 'reveal is-visible' : 'reveal'}`}
          style={{ ['--press-delay']: '200ms' } as React.CSSProperties}
        >
          <div className="h-0.5 min-w-0 flex-1 bg-ink" />
          <span className="shrink-0 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-mute sm:text-[10px] sm:tracking-[0.2em]">
            Personal press · concept → product
          </span>
          <div className="h-0.5 min-w-0 flex-1 bg-ink" />
        </div>

        {personalProjects.map((project) => {
          const Icon = project.icon;
          return (
            <div key={project.title} className="mt-5 sm:mt-6">
            <article
              className={`grid min-w-0 overflow-hidden border-2 border-ink bg-proof-soft sm:shadow-stamp md:grid-cols-2 ${
                visible ? 'reveal is-visible' : 'reveal'
              }`}
              style={{ ['--press-delay']: '240ms' } as React.CSSProperties}
            >
              <div className="relative min-h-[220px] border-b-2 border-ink bg-proof-dim/40 sm:min-h-[280px] md:min-h-[400px] md:border-b-0 md:border-r-2">
                <CropMarks tone="ink" draw={visible} className="z-10 opacity-40" />
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover md:object-contain md:p-4"
                />
                <div className="absolute left-3 top-3 z-10 border-2 border-ink bg-proof px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink shadow-stamp-sm sm:left-4 sm:top-4 sm:px-3">
                  {project.edition}
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-center p-5 sm:p-6 md:p-10">
                <div className="mb-4 flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-ink bg-ink text-proof shadow-stamp-sm sm:h-11 sm:w-11">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                      {project.category}
                    </div>
                    <h3 className="overflow-x-clip font-display text-2xl font-extrabold text-ink sm:text-3xl">
                      <span className="misreg" data-text={project.title}>
                        {project.title}
                      </span>
                    </h3>
                  </div>
                </div>

                <p className="leading-relaxed text-mute">{project.description}</p>

                <ProofMeta brief={project.challenge} result={project.impact} resultTone="process" />

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border-2 border-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    data-magnetic
                    data-magnetic-strength="0.12"
                    className="btn-ghost magnetic !px-4 !py-2.5 text-xs"
                  >
                    <GithubMark size={15} />
                    GitHub
                  </a>
                  {project.screens.length > 0 && (
                    <button
                      type="button"
                      onClick={() => openGallery(project.title, project.screens)}
                      data-magnetic
                      data-magnetic-strength="0.12"
                      className="btn-signal magnetic !px-4 !py-2.5 text-xs"
                    >
                      <Images size={15} />
                      Press proofs
                    </button>
                  )}
                </div>
              </div>
            </article>
            </div>
          );
        })}

        <div className="mt-12 flex justify-center px-1">
          <a
            href="https://github.com/maheshkumar39"
            target="_blank"
            rel="noreferrer"
            data-magnetic
            data-magnetic-strength="0.12"
            className="btn-ghost magnetic w-full max-w-sm justify-center sm:w-auto"
          >
            <GithubMark size={16} />
            Full archive on GitHub
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <ScreensGallery
        open={Boolean(gallery)}
        title={gallery?.title ?? ''}
        screens={gallery?.screens ?? []}
        activeIndex={activeScreen}
        onClose={closeGallery}
        onPrev={prevScreen}
        onNext={nextScreen}
      />
    </section>
  );
}
