const PALETTES = [
  ["#1c7488", "#0b1220"],
  ["#a95c2c", "#0b1220"],
  ["#2091ab", "#101c2e"],
  ["#874726", "#070c15"],
];

function hashSeed(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h;
}

/** Deterministic abstract gradient tile based on a text seed — used until real project photos are added. */
export function ProjectThumb({ seed, className = "" }: { seed: string; className?: string }) {
  const h = hashSeed(seed);
  const [c1, c2] = PALETTES[h % PALETTES.length];
  const cx = 20 + (h % 60);
  const cy = 20 + ((h >> 3) % 60);

  return (
    <svg viewBox="0 0 400 260" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`grad-${seed}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#grad-${seed})`} />
      <circle cx={`${cx}%`} cy={`${cy}%`} r="90" fill="#ffffff" opacity="0.06" />
      <g opacity="0.5" stroke="#ffffff" strokeWidth="1.5">
        <path d="M40 210 h80 M60 210 v-30 M100 210 v-45" fill="none" />
      </g>
    </svg>
  );
}
