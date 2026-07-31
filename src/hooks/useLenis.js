import { useEffect } from 'react'
import Lenis from 'lenis'
import useReducedMotion from './useReducedMotion.js'

export default function useLenis() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    let id
    const raf = time => { lenis.raf(time); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy() }
  }, [reduced])
}
