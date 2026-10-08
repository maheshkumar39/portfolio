export default function SectionLabel({
  mark,
  children,
  tone = 'ink',
}: {
  mark: string;
  children: string;
  tone?: 'ink' | 'proof';
}) {
  const text = tone === 'proof' ? 'text-proof/65' : 'text-mute';
  const chip =
    tone === 'proof'
      ? 'border-mark bg-mark text-ink'
      : 'border-ink bg-ink text-mark';

  return (
    <div
      className={`flex w-full min-w-0 max-w-full items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] sm:gap-3 sm:text-[11px] sm:tracking-[0.22em] ${text}`}
    >
      <span
        className={`inline-flex max-w-full shrink-0 items-center gap-1.5 border-2 px-2 py-0.5 font-bold ${chip}`}
      >
        <span className="h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
        <span className="truncate">{mark}</span>
      </span>
      <span className="min-w-0 truncate">{children}</span>
    </div>
  );
}
