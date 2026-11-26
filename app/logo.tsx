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

// La matita verticale accanto alla foto della hero: corpo a sei strisce
// (come nel logo) e punta di legno con la grafite rivolta in basso.
export function PencilVertical({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pencil-v flex flex-col ${className}`}>
      <div
        className="stripes anim-draw-y flex-1 rounded-t-[3px] shadow-[2px_3px_8px_-3px_rgb(43_40_38/0.35)]"
        style={{ "--d": "450ms" } as React.CSSProperties}
      />
      <svg
        viewBox="0 0 20 26"
        className="anim-rise block h-auto w-full shrink-0"
        style={{ "--d": "1250ms" } as React.CSSProperties}
      >
        <polygon points="0,0 20,0 10,26" fill="#f6dfb8" />
        <polygon points="10,0 20,0 10,26" fill="#ecca95" />
        <polygon points="6.5,17 13.5,17 10,26" fill="#3a3a3a" />
      </svg>
    </div>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <PencilMark className="h-10 w-10 shrink-0" />
      <span className="whitespace-nowrap font-display text-xl leading-none tracking-[0.06em] text-ink [font-variant-caps:small-caps]">
        Il Matitone
      </span>
    </span>
  );
}
