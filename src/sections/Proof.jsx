import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import content from '../content.js'
import './Proof.css'

export default function Proof() {
  const { proof } = content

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

        {proof.expectLabel && (
          <Reveal variant="fade" className="sec-proof__expect">
            {proof.expectLabel}
          </Reveal>
        )}

        {proof.blurb && (
          <Reveal variant="fade" className="sec-proof__blurb">
            <p>{proof.blurb}</p>
          </Reveal>
        )}

        <Reveal variant="stagger" className="sec-proof__grid">
          {proof.cases.map(item => (
            <RevealItem
              as="a"
              key={item.name}
              href={item.href}
              className="sec-proof__tile"
              aria-label={item.name}
            >
              <span className="sec-proof__tile-ruler" aria-hidden="true" />
              <span className="sec-proof__tile-media">
                <img
                  className="sec-proof__tile-img"
                  src={item.img}
                  alt={`${item.name} case study preview`}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="sec-proof__tile-meta">
                <span className="sec-proof__tile-name">{item.name}</span>
                <span className="sec-proof__tile-num" aria-hidden="true">({item.num})</span>
              </span>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
