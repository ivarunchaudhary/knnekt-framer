import SectionHeader from '../components/SectionHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import content from '../content.js'
import './Pillars.css'

// Measured live: cards 1-3 are sticky at top 80/120/160 with z-index 1/2/3,
// each parking 40px below the one before; the last card stays in normal flow
// and slides over the parked stack. See Pillars.css for the full derivation.
const STACK_TOP_BASE = 80
const STACK_TOP_STEP = 40

export default function Pillars() {
  const { index, subtitle, quip, headline, blurb, items } = content.pillars

  return (
    <section className="sec-pillars">
      <div className="sec-pillars__inner">
        <SectionHeader index={index} subtitle={subtitle} quip={quip} />
        <Reveal as="h2" variant="rise" className="sec-pillars__headline">{headline}</Reveal>
        <Reveal as="p" variant="fade" className="sec-pillars__blurb">{blurb}</Reveal>
        <ul className="sec-pillars__list">
          {items.map((item, i) => (
            <li
              className="sec-pillars__card"
              key={item.num}
              style={{
                '--stack-top': `${STACK_TOP_BASE + i * STACK_TOP_STEP}px`,
                '--stack-z': i + 1,
              }}
            >
              {/* The reveal lives on the inner box, never on the sticky element
                  itself — animating transform on a sticky box fights its own
                  offset while the animation runs. */}
              <Reveal variant="rise" className="sec-pillars__card-inner">
                <img
                  className="sec-pillars__thumb"
                  src={item.img}
                  alt=""
                  width="92"
                  height="130"
                  loading="lazy"
                  decoding="async"
                />
                <span className="sec-pillars__num">{item.num}</span>
                <h3 className="sec-pillars__name">{item.name}</h3>
                <p className="sec-pillars__text">{item.body}</p>
                <ul className="sec-pillars__tags">
                  {item.tags.map(tag => (
                    <li className="sec-pillars__tag" key={tag}>{tag}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
