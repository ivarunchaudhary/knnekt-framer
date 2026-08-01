import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react'
import Reveal from '../components/Reveal.jsx'
import Pill from '../components/Pill.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import content from '../content.js'
import './Hero.css'

// Measured off the live site with scripts/measure-motion.mjs: the ghost holds
// ~7s (sampled intervals 6992 / 6933ms).
const GHOST_HOLD_MS = 7000
const GHOST_CROSSFADE_S = 0.8
// The ghost is a watermark, not body copy — the live rotating container
// measures opacity 0.0986. This has to be the animation's target, since motion
// writes opacity inline and would otherwise override the stylesheet.
const GHOST_OPACITY = 0.1

const TRADEMARK = '®'

// The columns grow from the floor as the hero settles, one after the next —
// the HTML animates the same five fills off their `data-h`.
const BAR_EASE = [0.22, 1, 0.36, 1]
const BAR_DURATION = 1
const BAR_STAGGER = 0.09

// The sample readout beside the hero copy: one worked score, six pillars, and
// a column that is deliberately short. It is the argument the page makes in
// miniature, which is why it sits above the fold rather than inside [02].
function Diagnostic({ diagnostic }) {
  const reduced = useReducedMotion()

  return (
    <Reveal variant="rise" delay={0.2} className="sec-hero__panel">
      <div className="sec-hero__panel-head">
        <div>
          <span className="sec-hero__panel-label">{diagnostic.label}</span>
          <span className="sec-hero__panel-score">
            {diagnostic.score}<small>{diagnostic.outOf}</small>
          </span>
        </div>
        <span className="sec-hero__panel-flag">{diagnostic.flag}</span>
      </div>

      <div className="sec-hero__pillars">
        {diagnostic.pillars.map((pillar, i) => (
          <div className="sec-hero__pillar" key={pillar.label}>
            <span className="sec-hero__pillar-value">{pillar.value}</span>
            <span className="sec-hero__pillar-track">
              {reduced ? (
                <span className="sec-hero__pillar-fill" style={{ height: `${pillar.pct}%` }} />
              ) : (
                // `animate`, not `whileInView`: the enclosing Reveal drives its
                // children through variants, and a nested whileInView never
                // ran — the columns sat at zero. The hero is above the fold, so
                // there is nothing to wait for anyway.
                <motion.span
                  className="sec-hero__pillar-fill"
                  initial={{ height: 0 }}
                  animate={{ height: `${pillar.pct}%` }}
                  transition={{
                    duration: BAR_DURATION,
                    delay: 0.35 + i * BAR_STAGGER,
                    ease: BAR_EASE,
                  }}
                />
              )}
            </span>
            <span className="sec-hero__pillar-label">{pillar.label}</span>
          </div>
        ))}
      </div>

      <p className="sec-hero__panel-note">{diagnostic.caption}</p>
    </Reveal>
  )
}

export default function Hero() {
  const { hero } = content
  const reduced = useReducedMotion()
  const sectionRef = useRef(null)
  const [ghostIndex, setGhostIndex] = useState(0)

  useEffect(() => {
    if (reduced) return undefined
    const id = setInterval(() => {
      setGhostIndex(i => (i + 1) % hero.ghostRotation.length)
    }, GHOST_HOLD_MS)
    return () => clearInterval(id)
  }, [reduced, hero.ghostRotation.length])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const limeY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const blueY = useTransform(scrollYProgress, [0, 1], [0, 40])

  const lastLine = hero.headlineLines.length - 1

  return (
    <section className="sec-hero" ref={sectionRef}>
      <div className="sec-hero__bg" aria-hidden="true">
        <motion.div className="sec-hero__glow sec-hero__glow--lime" style={reduced ? undefined : { y: limeY }} />
        <motion.div className="sec-hero__glow sec-hero__glow--blue" style={reduced ? undefined : { y: blueY }} />
        <div className="sec-hero__grain" />
      </div>

      <div className="sec-hero__inner">
        <Reveal as="div" variant="fade" className="sec-hero__eyebrows">
          <span className="sec-hero__eyebrow">{hero.eyebrowLeft}</span>
          <span className="sec-hero__eyebrow">{hero.eyebrowMid}</span>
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
            {hero.headlineLines.map((line, i) => (
              <span className="sec-hero__headline-line" key={line}>
                {line}
                {i === lastLine && <span className="sec-hero__headline-mark">{TRADEMARK}</span>}
              </span>
            ))}
          </h1>
        </Reveal>

        {/* The copy keeps the full-width headline above it and pairs off with
            the sample readout, which fills the column the 34ch/58ch measures
            were already leaving empty. */}
        <div className="sec-hero__row">
          <div className="sec-hero__copy">
            <Reveal as="p" variant="rise" delay={0.1} className="sec-hero__subhead">{hero.subhead}</Reveal>
            <Reveal as="p" variant="rise" delay={0.15} className="sec-hero__body">{hero.body}</Reveal>

            <Reveal variant="rise" delay={0.2} className="sec-hero__actions">
              <Pill href={hero.ctaPrimary.href} label={hero.ctaPrimary.label} variant="dark" />
              <a className="sec-hero__link" href={hero.ctaSecondary.href}>{hero.ctaSecondary.label}</a>
            </Reveal>

            <Reveal as="p" variant="fade" delay={0.25} className="sec-hero__note">{hero.note}</Reveal>
          </div>

          <Diagnostic diagnostic={hero.diagnostic} />
        </div>
      </div>
    </section>
  )
}
