// Il marchio del Matitone ridisegnato in vettoriale per l'anteprima:
// la matita fatta di sei strisce colorate con la punta di legno.
// In produzione va sostituito con il file originale del logo.
const strips = [
  { color: "var(--c-violet)", x: 22 },
  { color: "var(--c-green)", x: 6 },
  { color: "var(--c-teal)", x: 14 },
  { color: "var(--c-pink)", x: 18 },
  { color: "var(--c-orange)", x: 4 },
  { color: "var(--c-yellow)", x: 10 },
];

export function PencilMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g transform="rotate(35 50 50) translate(2 27)">
        {strips.map((s, i) => (
          <rect
            key={s.color}
            className="pencil-strip"
            style={{ "--i": i } as React.CSSProperties}
            x={s.x}
            y={i * 8}
            width={70 - s.x}
            height={6}
            rx={0.6}
            fill={s.color}
          />
        ))}
        <g className="pencil-tip">
          <polygon points="70,-1 70,47 96,23" fill="#f6dfb8" />
          <polygon points="88,18.8 88,27.2 96,23" fill="#3a3a3a" />
        </g>
      </g>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <PencilMark className="h-10 w-10 shrink-0" />
      <span className="font-display text-xl leading-none tracking-[0.06em] text-ink [font-variant-caps:small-caps]">
        Il Matitone
      </span>
    </span>
  );
}
