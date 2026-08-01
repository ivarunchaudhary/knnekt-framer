import Reveal from '../components/Reveal.jsx'
import Pill from '../components/Pill.jsx'
import content from '../content.js'
import './FinalCta.css'

// The closing band. Dark surface, lime CTA — the page's only lime button,
// which is how the design reserves the accent for dark ground.
export default function FinalCta() {
  const { eyebrow, headline, body, cta, note } = content.finalCta

  return (
    <section className="sec-final">
      <div className="sec-final__inner">
        <Reveal variant="rise" className="sec-final__block">
          <p className="sec-final__eyebrow">{eyebrow}</p>
          <h2 className="sec-final__headline">
            {headline.map(line => (
              <span className="sec-final__headline-line" key={line}>{line}</span>
            ))}
          </h2>
          <p className="sec-final__body">{body}</p>
          <Pill href={cta.href} label={cta.label} variant="lime" />
          <p className="sec-final__note">{note}</p>
        </Reveal>
      </div>
    </section>
  )
}
