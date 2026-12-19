interface BiophilicHeroAccentProps {
  className?: string;
}

interface LeafPlacement {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  opacity: number;
}

// Exact points sampled along quadratic stem: M 345 -10 Q 265 130 125 225
const LEAVES: LeafPlacement[] = [
  { x: 301.3, y: 57.2, rotate: -72, scale: 0.95, opacity: 0.55 },
  { x: 267.2, y: 99.7, rotate: 160, scale: 0.92, opacity: 0.45 },
  { x: 236.6, y: 132.7, rotate: -86, scale: 1.0, opacity: 0.52 },
  { x: 198.7, y: 168.3, rotate: 148, scale: 0.88, opacity: 0.42 },
  { x: 163.0, y: 197.5, rotate: -98, scale: 0.82, opacity: 0.46 },
  { x: 125.0, y: 225.0, rotate: -130, scale: 0.78, opacity: 0.5 },
];

export function BiophilicHeroAccent({ className = "" }: BiophilicHeroAccentProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Soft ambient sunlit glow in the right corners */}
      <svg
        viewBox="0 0 600 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="biophilic-glow absolute inset-0 h-full w-full"
        preserveAspectRatio="xMaxYMid slice"
      >
        <defs>
          <radialGradient id="mbc-warm-glow" cx="92%" cy="88%" r="55%">
            <stop offset="0%" stopColor="#e8d2be" stopOpacity="0.42" />
            <stop offset="60%" stopColor="#f5e9de" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#f5e9de" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="mbc-sage-glow" cx="88%" cy="12%" r="48%">
            <stop offset="0%" stopColor="#b8d6cb" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#daeae4" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#daeae4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="400" fill="url(#mbc-warm-glow)" />
        <rect width="600" height="400" fill="url(#mbc-sage-glow)" />
      </svg>

      {/* Graceful eucalyptus sprig anchored seamlessly in the top-right */}
      <svg
        viewBox="0 0 360 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -right-2 -top-2 h-64 w-72 text-brand-400 opacity-55 sm:h-72 sm:w-80"
      >
        <defs>
          <linearGradient id="mbc-leaf-fill" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.34" />
          </linearGradient>
          <linearGradient id="mbc-stem-fade" x1="100%" y1="0%" x2="25%" y2="85%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.5" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Main arching stem */}
        <path
          d="M 345 -10 Q 265 130 125 225"
          stroke="url(#mbc-stem-fade)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Tapered closed leaves attached cleanly via fine petioles */}
        {LEAVES.map((leaf, index) => (
          <g
            key={index}
            transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate}) scale(${leaf.scale})`}
            opacity={leaf.opacity}
          >
            {/* Petiole connecting stem junction to leaf base */}
            <path
              d="M 0 0 C 0 -4 0 -7 0 -10"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Closed symmetrical tapered leaf blade */}
            <path
              d="M 0 -10 C -14 -24 -16 -50 0 -72 C 16 -50 14 -24 0 -10 Z"
              fill="url(#mbc-leaf-fill)"
              stroke="currentColor"
              strokeWidth="1.05"
              strokeLinejoin="round"
            />
            {/* Delicate central vein */}
            <path
              d="M 0 -12 C 0 -28 0 -44 0 -58"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeOpacity="0.55"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
