import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import Pill from '../components/Pill.jsx'
import content from '../content.js'
import './Doors.css'

// [01] Two doors, one call.
export default function Doors() {
  const { index, subtitle, quip, headline, blurb, items, footnote } = content.doors

  return (
    <section className="sec-doors" id="doors">
      <div className="sec-doors__inner">
        <SectionHeader index={index} subtitle={subtitle} quip={quip} />

        <Reveal variant="rise" className="sec-doors__lead">
          <h2 className="sec-doors__headline">
            {headline.map(line => (
              <span className="sec-doors__headline-line" key={line}>{line}</span>
            ))}
          </h2>
          <p className="sec-doors__blurb">{blurb}</p>
        </Reveal>

        <Reveal variant="stagger" className="sec-doors__grid">
          {items.map(item => (
            <RevealItem as="article" key={item.door} className="sec-doors__card">
              <div className="sec-doors__card-top">
                <span className="sec-doors__door">{item.door}</span>
                <span className="sec-doors__eyebrow">{item.eyebrow}</span>
              </div>
              <h3 className="sec-doors__name">{item.name}</h3>
              <p className="sec-doors__body">{item.body}</p>
              <ul className="sec-doors__points">
                {item.points.map(point => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="sec-doors__price">{item.price}</p>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal variant="fade" className="sec-doors__footnote">
          <div>
            <h3 className="sec-doors__footnote-title">{footnote.title}</h3>
            <p className="sec-doors__footnote-body">{footnote.body}</p>
          </div>
          <Pill href={footnote.cta.href} label={footnote.cta.label} variant="dark" />
        </Reveal>
      </div>
    </section>
  )
}
