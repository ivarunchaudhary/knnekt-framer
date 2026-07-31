import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import content from '../content.js'
import './Process.css'

export default function Process() {
  const { index, subtitle, quip, headline, introLines, steps } = content.process

  return (
    <section className="sec-process">
      <div className="sec-process__inner">
        <SectionHeader index={index} subtitle={subtitle} quip={quip} />

        <Reveal variant="rise" className="sec-process__lead">
          <h2 className="sec-process__heading">{headline}</h2>
          <p className="sec-process__intro">
            {introLines.map(line => (
              <span className="sec-process__intro-line" key={line}>{line}</span>
            ))}
          </p>
        </Reveal>

        <Reveal variant="stagger" className="sec-process__steps">
          {steps.map((step, i) => (
            <RevealItem
              as="div"
              key={step.num}
              className="sec-process__step"
              style={{ '--step-index': i }}
            >
              <span className="sec-process__num">{step.num}</span>
              {/* The card's height comes from this spacer, which is what keeps
                  every "STEP n" label on one line while the copy sits flush to
                  each card's own bottom edge. */}
              <span className="sec-process__spacer" aria-hidden="true" />
              <h3 className="sec-process__title">{step.title}</h3>
              <p className="sec-process__body">{step.body}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
