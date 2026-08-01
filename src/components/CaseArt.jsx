import { useId } from 'react'
import './CaseArt.css'

// The HTML's `tileArt`, ported: a generated motif — six sweeping curves, one
// offset disc, a grain wash — so a project's frames carry artwork instead of
// sitting blank until real screenshots land.
//
// The HTML tints each frame from an eight-colour table (`kindMeta`) over a
// near-black base. That palette does not exist here, so the geometry does the
// distinguishing instead: `seed` shifts the sweep bundle and moves the disc, and
// the accent picks one of the site's two — lime or blue. Same drawing, this
// site's voice.

// Small deterministic hash. Same seed always draws the same frame, so the art
// does not reshuffle on every render or between server and client.
function seedOf(str) {
  let h = 0
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) % 9973
  return h
}

export default function CaseArt({ seed = '', accentSeed = seed, className = '' }) {
  // Scoped per instance: sixteen frames on one page would otherwise share — and
  // fight over — a single gradient and filter id.
  const uid = useId()
  const s = seedOf(seed)
  const accent = seedOf(accentSeed) % 2 ? 'var(--blue)' : 'var(--lime)'

  // Drift bends the whole bundle of curves; the disc travels across the upper
  // right. Ranges are bounded so the disc never crops against the top edge —
  // a half-disc there reads as a rendering fault rather than a composition.
  const drift = s % 7
  const cx = 252 + (s % 5) * 24
  const cy = 72 + (s % 4) * 24
  const r = 50 + (s % 3) * 8

  return (
    <svg
      className={`case-art${className ? ` ${className}` : ''}`}
      viewBox="0 0 400 280"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}w`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--white)" stopOpacity="0.75" />
          <stop offset="1" stopColor="var(--ink)" stopOpacity="0.12" />
        </linearGradient>
        {/* Straight from the HTML: fractal noise, desaturated, laid on at a few
            percent so the flat fills pick up some tooth. */}
        <filter id={`${uid}g`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="400" height="280" fill="var(--block)" />
      <rect width="400" height="280" fill={`url(#${uid}w)`} />
      <circle cx={cx} cy={cy} r={r} fill={accent} opacity="0.6" />
      <g stroke="var(--ink)" strokeOpacity="0.16" fill="none">
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            d={`M${-40 + i * 80 - drift * 6} 300 Q ${120 + i * 40 + drift * 10} ${120 - i * 10} 420 ${40 + i * 30 - drift * 4}`}
            strokeWidth="1"
          />
        ))}
      </g>
      <rect width="400" height="280" filter={`url(#${uid}g)`} opacity="0.05" />
    </svg>
  )
}
