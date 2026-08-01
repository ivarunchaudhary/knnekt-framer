import { useId } from 'react'

// The readiness area chart from the HTML's `readinessChart`, redrawn in the
// site's palette: ink line and dots over a lime wash, on the white card.
// Geometry is unchanged — a 560x150 box, 8px padding, and a 40-100 scale, so
// the first plotted point is never pinned to the floor.
const W = 560
const H = 150
const PAD = 8
const MIN = 40
const MAX = 100
const GRID = [40, 55, 70, 85, 100]

// The HTML's `genWeekly`: readiness is only measured at intake and today, so
// the weeks between them are drawn as the straight line they are — this is an
// interpolation, not twelve recorded readings.
export function weeklyCurve(intake, today, weeks = 12) {
  return Array.from({ length: weeks }, (_, i) =>
    Math.round(intake + ((today - intake) * i) / (weeks - 1)))
}

export default function ReadinessChart({ weekly, caption }) {
  // Scoped per instance: two charts on one page would otherwise share — and
  // fight over — a single gradient id.
  const gradientId = useId()
  const n = weekly.length
  const x = i => PAD + i * ((W - 2 * PAD) / (n - 1))
  const y = v => H - PAD - ((v - MIN) / (MAX - MIN)) * (H - 2 * PAD)

  const points = weekly.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const area = `${PAD},${H - PAD} ${points} ${W - PAD},${H - PAD}`

  return (
    <svg
      className="readiness-chart"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={caption ?? `Readiness ${weekly[0]} at intake rising to ${weekly[n - 1]} today`}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--lime)" stopOpacity="0.85" />
          <stop offset="1" stopColor="var(--lime)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {GRID.map(g => (
        <line
          key={g}
          x1={PAD}
          y1={y(g)}
          x2={W - PAD}
          y2={y(g)}
          stroke="color-mix(in srgb, var(--ink) 10%, transparent)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}

      <polygon points={area} fill={`url(#${gradientId})`} />
      <polyline
        points={points}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
      {weekly.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r={i === n - 1 ? 4 : 2.4} fill="var(--ink)" />
      ))}
    </svg>
  )
}
