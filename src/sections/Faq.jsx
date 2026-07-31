import { useId, useState } from 'react'
import { motion } from 'motion/react'
import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import content from '../content.js'
import './Faq.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Faq() {
  const { index, subtitle, quip, blurb, items } = content.faq
  const [openIndex, setOpenIndex] = useState(null)
  const reduced = useReducedMotion()
  const baseId = useId()

  return (
    <section className="sec-faq">
      <div className="sec-faq__inner">
        {/* No display headline here — the quip is the section's only heading
            text (see header-contract.md). */}
        <SectionHeader index={index} subtitle={subtitle} quip={quip} quipAs="h2" />

        <div className="sec-faq__body">
          <Reveal variant="fade" className="sec-faq__blurb">
            <p>{blurb}</p>
          </Reveal>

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
                      <p className="sec-faq__answer">{item.a}</p>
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
                      <p className="sec-faq__answer">{item.a}</p>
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
