import { useEffect, useRef, useState } from 'react'
import useReducedMotion from '../hooks/useReducedMotion.js'

// `from` is the starting figure. It defaults to 0, but Trust's
// "34 → 71" tile must start at 34 — counting up from 0 there would flash
// "34 → 0", which is not a number the site ever means to show.
export default function Counter({ value, suffix = '', prefix = '', duration = 1.6, from = 0 }) {
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(reduced ? value : from)
  const ref = useRef(null)
  const done = useRef(false)
  const rafId = useRef(null)

  useEffect(() => {
    if (reduced) { setShown(value); return }
    const node = ref.current
    if (!node) return

    const io = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting || done.current) return
      done.current = true
      const start = performance.now()
      const tick = now => {
        const t = Math.min((now - start) / (duration * 1000), 1)
        const eased = 1 - Math.pow(1 - t, 3)
        setShown(Math.round(from + (value - from) * eased))
        if (t < 1) rafId.current = requestAnimationFrame(tick)
      }
      rafId.current = requestAnimationFrame(tick)
    }, { threshold: 0.4 })

    io.observe(node)
    return () => {
      io.disconnect()
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [value, duration, reduced, from])

  return <span ref={ref}>{prefix}{shown}{suffix}</span>
}
