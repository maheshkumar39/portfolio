import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import SectionLabel from './SectionLabel';
import CropMarks from './CropMarks';

type Weight = 3 | 4 | 5;

interface Skill {
  name: string;
  weight: Weight;
}

interface SkillGroup {
  plate: string;
  title: string;
  blurb: string;
  ink: 'signal' | 'process' | 'mark';
  skills: Skill[];
}

const featured = [
  'React Native',
  'TypeScript',
  'React',
  'Firebase',
  'Supabase',
  'Expo',
  'Redux',
  'Node.js',
];

const groups: SkillGroup[] = [
  {
    plate: '01',
    title: 'Mobile',
    blurb: 'Ship-ready cross-platform apps',
    ink: 'signal',
    skills: [
      { name: 'React Native', weight: 5 },
      { name: 'Expo', weight: 4 },
      { name: 'Redux Toolkit', weight: 4 },
      { name: 'React Navigation', weight: 5 },
    ],
  },
  {
    plate: '02',
    title: 'Frontend',
    blurb: 'Interfaces that feel intentional',
    ink: 'process',
    skills: [
      { name: 'React.js', weight: 5 },
      { name: 'TypeScript', weight: 4 },
      { name: 'JavaScript', weight: 5 },
      { name: 'Tailwind CSS', weight: 4 },
    ],
  },
  {
    plate: '03',
    title: 'Backend',
    blurb: 'APIs and server logic that hold',
    ink: 'mark',
    skills: [
      { name: 'Node.js', weight: 4 },
      { name: 'Express', weight: 3 },
      { name: 'REST APIs', weight: 5 },
      { name: 'Edge Functions', weight: 4 },
    ],
  },
  {
    plate: '04',
    title: 'Cloud',
    blurb: 'Auth, data, and realtime sync',
    ink: 'signal',
    skills: [
      { name: 'Firebase', weight: 5 },
      { name: 'Supabase', weight: 4 },
      { name: 'Firestore', weight: 4 },
      { name: 'PostgreSQL', weight: 3 },
    ],
  },
  {
    plate: '05',
    title: 'Tools',
    blurb: 'Day-to-day shipping toolkit',
    ink: 'process',
    skills: [
      { name: 'Git / GitHub', weight: 5 },
      { name: 'Figma', weight: 3 },
      { name: 'Android Studio', weight: 4 },
      { name: 'Xcode', weight: 3 },
    ],
  },
  {
    plate: '06',
    title: 'Delivery',
    blurb: 'From build to store shelves',
    ink: 'mark',
    skills: [
      { name: 'App Store', weight: 4 },
      { name: 'Play Store', weight: 4 },
      { name: 'Agile / Scrum', weight: 4 },
      { name: 'Cross-Platform', weight: 5 },
    ],
  },
];

const inkBar = {
  signal: 'bg-signal',
  process: 'bg-process',
  mark: 'bg-mark',
};

const inkBorder = {
  signal: 'border-signal',
  process: 'border-process',
  mark: 'border-mark',
};

function WeightMarks({
  weight,
  ink,
  rowIndex = 0,
}: {
  weight: Weight;
  ink: keyof typeof inkBar;
  rowIndex?: number;
}) {
  return (
    <div
      className="flex shrink-0 items-center gap-0.5"
      style={{ ['--row-i']: rowIndex } as React.CSSProperties}
      aria-label={`Weight ${weight} of 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          style={{ ['--dot-i']: i } as React.CSSProperties}
          className={`density-dot h-1.5 w-1.5 border border-current sm:h-2 sm:w-2 sm:border-ink ${
            i < weight ? `is-ink ${inkBar[ink]}` : 'bg-transparent'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Skills() {
  const { ref, visible } = useInView();
  const [openPlate, setOpenPlate] = useState(0);

  return (
    <section id="skills" className="relative overflow-x-clip border-b-2 border-ink bg-ink py-12 sm:py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] grid-proof" aria-hidden="true" />

      <div ref={ref} className="page-pad relative">
        <div className={visible ? 'reveal is-visible' : 'reveal'}>
          <SectionLabel mark="Plate 03" tone="proof">
            Toolkit
          </SectionLabel>
          <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <h2
              className="mobile-spine max-w-xl font-display text-[clamp(1.65rem,7vw,3.75rem)] font-extrabold leading-[0.95] tracking-tight text-proof"
              data-plate="03"
            >
              What I ship
              <span className="text-mark"> with.</span>
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-proof/55 lg:pb-1 lg:text-right">
              Clear stack. Core tools up top — full plates below.
            </p>
          </div>
        </div>

        {/* Featured — wrap stamps, never sideways scroll */}
        <div
          className={`mt-7 sm:mt-10 ${visible ? 'reveal-plate is-visible' : 'reveal-plate'}`}
          style={{ ['--press-delay']: '80ms' } as React.CSSProperties}
        >
          <div className="overflow-hidden border-2 border-proof/30 bg-ink-soft">
            <div className="flex items-center justify-between gap-2 border-b-2 border-proof/20 px-3 py-2 sm:px-5 sm:py-2.5">
              <span className="font-mono text-[9px] uppercase tracking-wider text-mark sm:text-[10px]">
                Core press
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-proof/35 sm:text-[10px]">
                {featured.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 p-3 sm:gap-2.5 sm:p-5">
              {featured.map((item, i) => (
                <span
                  key={item}
                  className={`border-2 border-ink px-2.5 py-1.5 font-display text-[10px] font-bold uppercase tracking-wide sm:px-3 sm:py-2 sm:text-sm sm:shadow-stamp-sm ${
                    i === 0 ? 'bg-signal text-ink' : 'bg-proof text-ink'
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: accordion ink plates — one open at a time, zero sideways overflow */}
        <div className="mt-6 space-y-0 sm:hidden">
          <div className="mb-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-proof/45">
            <span>Specimen book</span>
            <span className="text-mark">{groups.length} plates</span>
          </div>
          {groups.map((group, index) => {
            const open = openPlate === index;
            return (
              <div key={group.title} className="mobile-skill-bar !block !p-0">
                <button
                  type="button"
                  onClick={() => setOpenPlate(open ? -1 : index)}
                  className="flex w-full items-center justify-between gap-3 px-3 py-3.5 text-left"
                  aria-expanded={open}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center font-mono text-[10px] font-bold text-ink ${inkBar[group.ink]}`}
                    >
                      {group.plate}
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-extrabold uppercase tracking-wide text-proof">
                        {group.title}
                      </div>
                      <div className="truncate font-mono text-[9px] text-proof/40">{group.blurb}</div>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-mark">{open ? '−' : '+'}</span>
                </button>
                {open && (
                  <ul className="border-t border-proof/15 px-3 pb-3">
                    {group.skills.map((skill, i) => (
                      <li
                        key={skill.name}
                        className={`flex items-center justify-between gap-2 py-2.5 ${
                          i < group.skills.length - 1 ? 'border-b border-proof/10' : ''
                        }`}
                      >
                        <span className="min-w-0 font-mono text-[11px] text-proof/85">{skill.name}</span>
                        <WeightMarks weight={skill.weight} ink={group.ink} rowIndex={i} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop / tablet: specimen grid */}
        <div className="mt-6 hidden gap-4 sm:mt-8 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {groups.map((group, index) => (
            <div key={group.title} className="stamp-safe min-w-0">
              <article
                data-cursor="hot"
                className={`relative flex h-full min-w-0 flex-col overflow-hidden border-2 border-proof/25 bg-ink-soft transition-colors hover:border-proof/50 ${
                  visible ? 'reveal is-visible density-live' : 'reveal'
                }`}
                style={{ ['--press-delay']: `${140 + index * 60}ms` } as React.CSSProperties}
              >
                <CropMarks tone="proof" draw={visible} className="opacity-40" />

                <header className="relative z-[1] flex items-start justify-between gap-3 border-b-2 border-proof/15 px-5 py-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center font-mono text-[10px] font-bold text-ink ${inkBar[group.ink]}`}
                      >
                        {group.plate}
                      </span>
                      <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-proof">
                        {group.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-proof/45">{group.blurb}</p>
                  </div>
                  <span
                    className={`mt-1 h-3 w-3 shrink-0 border-2 ${inkBorder[group.ink]} ${inkBar[group.ink]}`}
                    aria-hidden="true"
                  />
                </header>

                <ul className="relative z-[1] flex flex-1 flex-col">
                  {group.skills.map((skill, i) => (
                    <li
                      key={skill.name}
                      className={`flex items-center justify-between gap-3 px-5 py-3 ${
                        i < group.skills.length - 1 ? 'border-b border-proof/10' : ''
                      }`}
                    >
                      <span className="min-w-0 truncate font-mono text-[13px] text-proof/85">
                        {skill.name}
                      </span>
                      <WeightMarks weight={skill.weight} ink={group.ink} rowIndex={i} />
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>

        <p className="mt-6 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-proof/35 sm:block">
          Specimen book · weights from production work, not tutorials
        </p>
      </div>
    </section>
  );
}
