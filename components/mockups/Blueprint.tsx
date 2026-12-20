/**
 * Technical line drawing of a 20 ft container: side elevation and door end.
 * Every stroke uses pathLength=1 so the FAQ section can draw it on scroll.
 */
export default function Blueprint({ className }: { className?: string }) {
  const ribs = Array.from({ length: 22 }, (_, i) => 52 + i * 18);
  const p = { pathLength: 1, "data-bp": "" } as const;

  return (
    <svg viewBox="0 0 640 380" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      {/* ── Side elevation ── */}
      <rect {...p} x="40" y="70" width="420" height="190" />
      <rect {...p} x="40" y="70" width="420" height="12" />
      <rect {...p} x="40" y="248" width="420" height="12" />
      {ribs.map((x) => (
        <path key={x} {...p} d={`M${x} 82V248`} strokeOpacity="0.7" />
      ))}
      {/* corner castings */}
      {[
        [40, 70],
        [446, 70],
        [40, 246],
        [446, 246],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} {...p} x={x} y={y} width="14" height="14" />
      ))}
      {/* forklift pockets */}
      <rect {...p} x="170" y="252" width="36" height="8" />
      <rect {...p} x="294" y="252" width="36" height="8" />

      {/* length dimension */}
      <path {...p} d="M40 40V60M460 40V60M40 50H460" />
      <path {...p} d="M40 50l8 -4v8zM460 50l-8 -4v8z" />
      {/* height dimension */}
      <path {...p} d="M20 70H34M20 260H34M26 70V260" />

      {/* ── Door end ── */}
      <rect {...p} x="500" y="70" width="110" height="190" />
      <path {...p} d="M555 70V260" />
      {[514, 530, 580, 596].map((x) => (
        <path key={x} {...p} d={`M${x} 84V246`} strokeOpacity="0.8" />
      ))}
      {[514, 530, 580, 596].map((x) => (
        <rect key={`h${x}`} {...p} x={x - 3} y="150" width="6" height="18" />
      ))}
      <rect {...p} x="500" y="70" width="110" height="12" />
      <rect {...p} x="500" y="248" width="110" height="12" />
      {/* width dimension */}
      <path {...p} d="M500 290V306M610 290V306M500 298H610" />

      {/* ── Base frame below ── */}
      <path {...p} d="M40 300H460M40 316H460M40 300V316M460 300V316" strokeOpacity="0.6" />
      {[90, 150, 210, 270, 330, 390].map((x) => (
        <path key={`b${x}`} {...p} d={`M${x} 300V316`} strokeOpacity="0.6" />
      ))}

      <g fill="currentColor" stroke="none" fontSize="9" fontFamily="var(--font-inter), sans-serif" data-bp-text="">
        <text x="236" y="44" textAnchor="middle">6058</text>
        <text x="16" y="168" textAnchor="middle" transform="rotate(-90 16 168)">
          2591
        </text>
        <text x="555" y="320" textAnchor="middle">2438</text>
        <text x="40" y="344">SIDE ELEVATION · 20FT ISO</text>
        <text x="500" y="344">DOOR END</text>
      </g>
    </svg>
  );
}
