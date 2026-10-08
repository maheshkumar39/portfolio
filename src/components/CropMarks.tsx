export default function CropMarks({
  className = '',
  tone = 'ink',
  draw = false,
}: {
  className?: string;
  tone?: 'ink' | 'proof' | 'mark';
  /** Corner marks draw in when true (transform-only) */
  draw?: boolean;
}) {
  const color =
    tone === 'proof' ? 'border-proof/50' : tone === 'mark' ? 'border-mark' : 'border-ink';

  return (
    <div
      className={`pointer-events-none absolute inset-1.5 sm:inset-2.5 ${draw ? 'crop-draw is-drawn' : ''} ${className}`}
      aria-hidden="true"
    >
      <span className={`crop-tl absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 sm:h-3.5 sm:w-3.5 ${color}`} />
      <span className={`crop-tr absolute right-0 top-0 h-2.5 w-2.5 border-r-2 border-t-2 sm:h-3.5 sm:w-3.5 ${color}`} />
      <span className={`crop-bl absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 sm:h-3.5 sm:w-3.5 ${color}`} />
      <span className={`crop-br absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 sm:h-3.5 sm:w-3.5 ${color}`} />
    </div>
  );
}
