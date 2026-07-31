import SectionHeader from '../components/SectionHeader.jsx'
import Counter from '../components/Counter.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import content from '../content.js'
import './Trust.css'

// Trust's four stat values are not plain integers — "12 weeks", "34 → 71",
// "+91%", "+26". Each still decomposes cleanly into a literal prefix, one
// integer that can animate, and a literal suffix, so Counter can drive the
// integer while the rest renders as static text in the same run of type.
// e.g. "34 → 71" -> prefix "34 → ", value 71, suffix "".
function parseStat(value) {
  const match = value.match(/^(.*?)(-?\d+)([^\d]*)$/)
  if (!match) return { prefix: '', number: null, suffix: value }
  return { prefix: match[1], number: Number(match[2]), suffix: match[3] }
}

// If the prefix itself ends in a "N → " arrow, the live capture's pre-settle
// state is that leading number (e.g. "34 → 34"), not 0 — Counter must start
// there instead of flashing "34 → 0".
function arrowStart(prefix) {
  const match = prefix.match(/(-?\d+)\s*→/)
  return match ? Number(match[1]) : 0
}

function Stat({ stat }) {
  const { prefix, number, suffix } = parseStat(stat.value)
  return (
    <RevealItem as="div" className="sec-trust__stat">
      <div className="sec-trust__stat-value">
        {number === null
          ? stat.value
          : <Counter prefix={prefix} value={number} suffix={suffix} from={arrowStart(prefix)} />}
      </div>
      <div className="sec-trust__stat-label">{stat.label}</div>
    </RevealItem>
  )
}

export default function Trust() {
  const {
    index, subtitle, quip, headline, bodyLines, portrait, avatars,
    statement, statementBody, stats, story,
  } = content.trust
  const paragraphs = story.split('\n\n')
  // Measured: the first two stats close out the tall lead card, the last two
  // fill the short card beneath it.
  const leadStats = stats.slice(0, 2)
  const tailStats = stats.slice(2)

  return (
    <section className="sec-trust">
      <div className="sec-trust__inner">
        <SectionHeader index={index} subtitle={subtitle} quip={quip} />

        <Reveal variant="rise" className="sec-trust__hero">
          <h2 className="sec-trust__heading">{headline}</h2>
          <p className="sec-trust__body">
            {bodyLines.map(line => (
              <span className="sec-trust__body-line" key={line}>{line}</span>
            ))}
          </p>
        </Reveal>

        <Reveal variant="rise" className="sec-trust__row">
          <div className="sec-trust__card sec-trust__portrait-card">
            <img
              className="sec-trust__portrait"
              src={portrait}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="sec-trust__lead-col">
            <div className="sec-trust__card sec-trust__lead">
              <ul className="sec-trust__avatars" aria-hidden="true">
                {avatars.map((src, i) => (
                  <li key={src}>
                    <img className="sec-trust__avatar" src={src} alt="" width="36" height="36" loading="lazy" decoding="async" />
                  </li>
                ))}
              </ul>

              <p className="sec-trust__statement">{statement}</p>
              <p className="sec-trust__lead-body">{statementBody}</p>

              <Reveal variant="stagger" className="sec-trust__stats">
                {leadStats.map(stat => <Stat key={stat.label} stat={stat} />)}
              </Reveal>
            </div>

            <Reveal variant="stagger" className="sec-trust__card sec-trust__stats-card">
              <div className="sec-trust__stats">
                {tailStats.map(stat => <Stat key={stat.label} stat={stat} />)}
              </div>
            </Reveal>
          </div>

          <div className="sec-trust__card sec-trust__story">
            {paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
