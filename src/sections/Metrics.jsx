import SectionHeader from '../components/SectionHeader.jsx'
import Counter from '../components/Counter.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import content from '../content.js'
import './Metrics.css'

export default function Metrics() {
  const { metrics } = content

  return (
    <section className="sec-metrics">
      <div className="sec-metrics__inner">
        <SectionHeader index={metrics.index} subtitle={metrics.subtitle} quip={metrics.quip} />

        <div className="sec-metrics__body">
          <Reveal variant="rise" className="sec-metrics__rating">
            <span className="sec-metrics__rating-value">{metrics.rating}</span>
            <span className="sec-metrics__rating-suffix">{metrics.ratingSuffix}</span>
          </Reveal>

          {/* Right column: the 62px display headline sits beside the rating,
              with the stats grid below it — both share the headline's x. */}
          <div className="sec-metrics__content">
            <Reveal as="h2" variant="rise" className="sec-metrics__headline">
              {metrics.headline}
            </Reveal>

            <Reveal variant="stagger" className="sec-metrics__stats">
              {metrics.stats.map(stat => (
                <RevealItem as="div" key={stat.label} className="sec-metrics__stat">
                  <div className="sec-metrics__stat-value">
                    <Counter value={Number(stat.value)} suffix={stat.suffix} />
                  </div>
                  <div className="sec-metrics__stat-label">{stat.label}</div>
                </RevealItem>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
