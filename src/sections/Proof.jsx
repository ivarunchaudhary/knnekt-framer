import { useCallback, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import CaseArt from '../components/CaseArt.jsx'
import CaseOverlay from '../components/CaseOverlay.jsx'
import SprintBento from './SprintBento.jsx'
import StudioCase from './StudioCase.jsx'
import content from '../content.js'
import './Proof.css'

// The Sprint cohort carousel: one founder's twelve weeks at a time, stepped by
// the prev/next control above it. The HTML cycles the same four founders.
function SprintCarousel({ sprint, onOpen }) {
  const { founders, avatars, navLabel, portraitNote, commitsLabel, openLabel } = sprint
  const [index, setIndex] = useState(0)
  const founder = founders[index]
  const step = d => setIndex(i => (i + d + founders.length) % founders.length)

  return (
    <>
      <div className="sec-proof__carousel-nav">
        <span className="sec-proof__chip">{navLabel}</span>
        <div className="sec-proof__carousel-ctl">
          <button
            type="button"
            className="sec-proof__carousel-step"
            onClick={() => step(-1)}
            aria-label="Previous founder"
          >‹</button>
          {/* Announced on step, so the control is usable without seeing the
              card swap below it. */}
          <span className="sec-proof__carousel-name" aria-live="polite">{founder.name}</span>
          <span className="sec-proof__carousel-pos">{index + 1} / {founders.length}</span>
          <button
            type="button"
            className="sec-proof__carousel-step"
            onClick={() => step(1)}
            aria-label="Next founder"
          >›</button>
          {/* The card below opens on click for pointer users; this is the same
              action as a real control, so it works from the keyboard too. */}
          <button
            type="button"
            className="sec-proof__carousel-open"
            onClick={() => onOpen(index)}
          >
            {openLabel} <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

      {/* Keyed on the founder so the card remounts and re-runs its fade. */}
      <div
        className="sec-proof__bento-open"
        key={founder.num}
        onClick={() => onOpen(index)}
      >
        <SprintBento
          founder={founder}
          avatars={avatars}
          portraitNote={portraitNote}
          commitsLabel={commitsLabel}
        />
      </div>
    </>
  )
}

export default function Proof() {
  const { proof } = content
  const { studio, sprint } = proof

  // Which collection is open, and where in it. Studio and Sprint each cycle
  // within themselves and never across — stepping past the last Studio case
  // wraps to the first, it does not walk into the Sprint founders.
  const [reader, setReader] = useState(null)
  const items = reader?.mode === 'sprint' ? sprint.founders : studio.cases
  const item = reader ? items[reader.index] : null

  const close = useCallback(() => setReader(null), [])
  const step = useCallback(d => {
    setReader(r => {
      if (!r) return r
      const list = r.mode === 'sprint' ? sprint.founders : studio.cases
      return { ...r, index: (r.index + d + list.length) % list.length }
    })
  }, [sprint.founders, studio.cases])
  const reset = useCallback(() => setReader(r => (r ? { ...r, index: 0 } : r)), [])

  return (
    <section className="sec-proof">
      <div className="sec-proof__inner">
        <SectionHeader index={proof.index} subtitle={proof.subtitle} quip={proof.quip} />

        {proof.headline && (
          <Reveal as="h2" variant="rise" className="sec-proof__headline">
            {proof.headline.map(line => (
              <span className="sec-proof__headline-line" key={line}>{line}</span>
            ))}
          </Reveal>
        )}

        <Reveal variant="fade" className="sec-proof__expect">
          {studio.label}
        </Reveal>

        {proof.blurb && (
          <Reveal variant="fade" className="sec-proof__blurb">
            <p>{proof.blurb}</p>
          </Reveal>
        )}

        <Reveal variant="stagger" className="sec-proof__grid">
          {studio.cases.map((item, i) => (
            <RevealItem
              as="button"
              type="button"
              key={item.name}
              className="sec-proof__tile"
              onClick={() => setReader({ mode: 'studio', index: i })}
            >
              <span className="sec-proof__tile-ruler" aria-hidden="true" />
              <span className="sec-proof__tile-media">
                {/* The template case ships without a client photograph. It gets
                    the generated motif and its flag, so an empty slot reads as
                    the scaffold it is instead of a broken image. */}
                {item.img ? (
                  <img
                    className="sec-proof__tile-img"
                    src={item.img}
                    alt={`${item.name} case study preview`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <>
                    <CaseArt seed={`${item.name}-${item.num}-hero`} accentSeed={item.sector} />
                    <span className="sec-proof__tile-flag">{item.flag}</span>
                  </>
                )}
              </span>
              <span className="sec-proof__tile-meta">
                <span className="sec-proof__tile-name">{item.name}</span>
                <span className="sec-proof__tile-num" aria-hidden="true">({item.num})</span>
              </span>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal variant="fade" className="sec-proof__note">
          <p>{studio.note}</p>
        </Reveal>

        <div className="sec-proof__sprint">
          <Reveal variant="rise" className="sec-proof__sprint-head">
            <h3 className="sec-proof__sprint-headline">
              {sprint.headline.map(line => (
                <span className="sec-proof__headline-line" key={line}>{line}</span>
              ))}
            </h3>
            <div className="sec-proof__sprint-intro">
              <span className="sec-proof__chip">{sprint.label}</span>
              <p className="sec-proof__sprint-note">{sprint.note}</p>
            </div>
          </Reveal>

          <SprintCarousel
            sprint={sprint}
            onOpen={i => setReader({ mode: 'sprint', index: i })}
          />

          {/* The pilot ran before any of this existed — the HTML closes [08]
              with that admission, set apart in a dashed card. */}
          <Reveal variant="fade" className="sec-proof__gap">
            <div>
              <h4 className="sec-proof__gap-title">{sprint.gap.title}</h4>
              <p className="sec-proof__gap-body">{sprint.gap.body}</p>
            </div>
            <a className="sec-proof__gap-link" href={sprint.gap.cta.href}>
              {sprint.gap.cta.label} <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {item && (
          <CaseOverlay
            key={reader.mode}
            label={`${reader.mode === 'sprint' ? sprint.label : studio.label} — ${item.name}`}
            modeLabel={reader.mode === 'sprint' ? sprint.modeLabel : studio.modeLabel}
            index={reader.index}
            total={items.length}
            onClose={close}
            onStep={step}
            onReset={reset}
          >
            {reader.mode === 'sprint' ? (
              <>
                <div className="sec-proof__ov-head">
                  <span>{item.num} // {sprint.overlayLabel}</span>
                  <span>{item.sector} · {item.flag}</span>
                </div>
                <SprintBento
                  founder={item}
                  avatars={sprint.avatars}
                  portraitNote={sprint.portraitNote}
                  commitsLabel={sprint.commitsLabel}
                />
              </>
            ) : (
              <StudioCase item={item} />
            )}
          </CaseOverlay>
        )}
      </AnimatePresence>
    </section>
  )
}
