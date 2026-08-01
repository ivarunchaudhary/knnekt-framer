import { useId, useState } from 'react'
import { motion } from 'motion/react'
import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import content from '../content.js'
import './Faq.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Faq() {
  const { index, subtitle, quip, headline, blurb, aside, items } = content.faq
  const [openIndex, setOpenIndex] = useState(null)
  const reduced = useReducedMotion()
  const baseId = useId()

  return (
    <section className="sec-faq">
      <div className="sec-faq__inner">
        {/* No display headline here — the quip is the section's only heading
            text (see header-contract.md). */}
        <SectionHeader index={index} subtitle={subtitle} quip={quip} />

        <Reveal as="h2" variant="rise" className="sec-faq__headline">
          {headline.map(line => (
            <span className="sec-faq__headline-line" key={line}>{line}</span>
          ))}
        </Reveal>

        <div className="sec-faq__body">
          {/* The rail cell stretches to the accordion's height; the inner
              wrapper is what sticks, so the blurb and ask-card travel with
              the questions instead of stranding an empty column. */}
          <div className="sec-faq__rail">
            <div className="sec-faq__rail-inner">
              <Reveal variant="fade" className="sec-faq__blurb">
                <p>{blurb}</p>
              </Reveal>

              <Reveal variant="fade" className="sec-faq__aside">
                <span className="sec-faq__aside-label">{aside.label}</span>
                <p className="sec-faq__aside-body">{aside.body}</p>

                <span className="sec-faq__aside-faces">
                  <span className="sec-faq__avatars" aria-hidden="true">
                    {aside.avatars.map(src => (
                      <img
                        className="sec-faq__avatar"
                        src={src}
                        alt=""
                        key={src}
                        loading="lazy"
                        decoding="async"
                      />
                    ))}
                  </span>
                  <span className="sec-faq__aside-note">{aside.avatarsNote}</span>
                </span>

                <a className="sec-faq__aside-cta" href={aside.cta.href}>
                  {aside.cta.label} <span aria-hidden="true">→</span>
                </a>
              </Reveal>
            </div>
          </div>

          <Reveal variant="stagger" className="sec-faq__list">
            {items.map((item, i) => {
              const isOpen = openIndex === i
              const buttonId = `${baseId}-trigger-${i}`
              const panelId = `${baseId}-panel-${i}`

              return (
                <RevealItem as="div" key={item.q} className="sec-faq__item">
                  <h3 className="sec-faq__question">
                    <button
                      type="button"
                      id={buttonId}
                      className="sec-faq__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                    >
                      <span className="sec-faq__trigger-text">{item.q}</span>
                      <span className="sec-faq__trigger-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>

                  {reduced ? (
                    <section
                      role="region"
                      id={panelId}
                      aria-labelledby={buttonId}
                      className="sec-faq__panel"
                      hidden={!isOpen}
                    >
                      {item.a.map(para => (
                        <p className="sec-faq__answer" key={para}>{para}</p>
                      ))}
                    </section>
                  ) : (
                    <motion.section
                      role="region"
                      id={panelId}
                      aria-labelledby={buttonId}
                      className="sec-faq__panel"
                      initial={false}
                      animate={{ height: isOpen ? 'auto' : 0 }}
                      aria-hidden={!isOpen}
                      transition={{ duration: 0.4, ease: EASE }}
                      style={{ overflow: 'hidden' }}
                    >
                      {item.a.map(para => (
                        <p className="sec-faq__answer" key={para}>{para}</p>
                      ))}
                    </motion.section>
                  )}
                </RevealItem>
              )
            })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
