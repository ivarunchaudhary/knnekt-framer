import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import content from '../content.js'
import './Testimonials.css'

// [09] In their words. Every quote is flagged "· sample" in the source copy —
// keep that flag visible; it is the point of the section's own subtitle.
export default function Testimonials() {
  const { index, subtitle, quip, headline, blurb, items } = content.testimonials

  return (
    <section className="sec-quotes">
      <div className="sec-quotes__inner">
        <SectionHeader index={index} subtitle={subtitle} quip={quip} />

        <Reveal variant="rise" className="sec-quotes__lead">
          <h2 className="sec-quotes__headline">
            {headline.map(line => (
              <span className="sec-quotes__headline-line" key={line}>{line}</span>
            ))}
          </h2>
          <p className="sec-quotes__blurb">{blurb}</p>
        </Reveal>

        <Reveal variant="stagger" className="sec-quotes__grid">
          {items.map(item => (
            <RevealItem as="figure" key={item.initials} className="sec-quotes__card">
              <span className="sec-quotes__mark" aria-hidden="true">&ldquo;</span>
              <blockquote className="sec-quotes__quote">{item.quote}</blockquote>
              <figcaption className="sec-quotes__who">
                <span className="sec-quotes__avatar" aria-hidden="true">{item.initials}</span>
                <span className="sec-quotes__meta">
                  <span className="sec-quotes__name">
                    {item.name} <span className="sec-quotes__flag">{item.flag}</span>
                  </span>
                  <span className="sec-quotes__role">{item.role}</span>
                </span>
              </figcaption>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
