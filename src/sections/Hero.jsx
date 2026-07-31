import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import content from '../content.js'
import './Hero.css'

// Measured off the live site with scripts/measure-motion.mjs: sampling the
// 40px ghost element over a 22s window gave changes at 3212 / 10204 / 17137ms,
// i.e. intervals of 6992 and 6933ms. So the hold is 7s, not the 4s this was
// originally guessed at. (The crossfade itself is still an estimate — the
// sampler cannot resolve it, and the live site's only CSS transition is the
// 0.2s ease-out used for hover states.)
const GHOST_HOLD_MS = 7000
const GHOST_CROSSFADE_S = 0.8 // crossfade duration between mantras

// The ghost is a faint watermark, not body copy — the live rotating container
// measures opacity 0.0986. This has to be the animation's target value, not
// just a CSS rule: motion writes opacity inline, so animating to 1 overrode
// the stylesheet and rendered the mantra at full ink, where two mantras
// crossfading on top of each other read as a collision rather than a fade.
const GHOST_OPACITY = 0.1

// The capture shows the trailing "®" as its own text node — fs 28/fw 600
// beside the 63px headline — not baked into the display size. Split on the
// trailing character rather than hardcoding the headline string, since the
// copy still has to come from content.js unmodified.
const TRADEMARK = '®'

export default function Hero() {
  const { hero } = content
  const reduced = useReducedMotion()
  const sectionRef = useRef(null)
  const [ghostIndex, setGhostIndex] = useState(0)
  const hasTrademark = hero.headline.endsWith(TRADEMARK)
  const headlineMain = hasTrademark
    ? hero.headline.slice(0, -TRADEMARK.length)
    : hero.headline

  useEffect(() => {
    if (reduced) return undefined
    const id = setInterval(() => {
      setGhostIndex(i => (i + 1) % hero.ghostRotation.length)
    }, GHOST_HOLD_MS)
    return () => clearInterval(id)
  }, [reduced, hero.ghostRotation.length])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const limeY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const blueY = useTransform(scrollYProgress, [0, 1], [0, 40])

  return (
    <section className="sec-hero" ref={sectionRef}>
      <div className="sec-hero__bg" aria-hidden="true">
        <motion.div
          className="sec-hero__glow sec-hero__glow--lime"
          style={reduced ? undefined : { y: limeY }}
        />
        <motion.div
          className="sec-hero__glow sec-hero__glow--blue"
          style={reduced ? undefined : { y: blueY }}
        />
        <div className="sec-hero__grain" />
      </div>

      <div className="sec-hero__inner">
        <Reveal as="div" variant="fade" className="sec-hero__eyebrows">
          <span className="sec-hero__eyebrow">{hero.eyebrowLeft}</span>
          <span className="sec-hero__eyebrow sec-hero__eyebrow--right">{hero.eyebrowRight}</span>
        </Reveal>

        <Reveal as="div" variant="rise" delay={0.05} className="sec-hero__headline-wrap">
          {reduced ? (
            <div className="sec-hero__ghost" aria-hidden="true">{hero.ghostRotation[0]}</div>
          ) : (
            <AnimatePresence mode="sync">
              <motion.div
                key={ghostIndex}
                className="sec-hero__ghost"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: GHOST_OPACITY }}
                exit={{ opacity: 0 }}
                transition={{ duration: GHOST_CROSSFADE_S, ease: 'easeInOut' }}
              >
                {hero.ghostRotation[ghostIndex]}
              </motion.div>
            </AnimatePresence>
          )}

          <h1 className="sec-hero__headline">
            {headlineMain}
            {hasTrademark && <span className="sec-hero__headline-mark">{TRADEMARK}</span>}
          </h1>
        </Reveal>

        <div className="sec-hero__row">
          <Reveal as="p" variant="rise" delay={0.1} className="sec-hero__body">
            {hero.body}
          </Reveal>

          <Reveal variant="stagger" className="sec-hero__disciplines">
            {hero.disciplines.map(d => (
              <RevealItem as="div" key={d.num} className="sec-hero__discipline">
                <span className="sec-hero__discipline-num">{d.num})</span>
                <span className="sec-hero__discipline-label">{d.label}</span>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
