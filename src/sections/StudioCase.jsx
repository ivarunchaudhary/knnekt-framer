import CaseArt from '../components/CaseArt.jsx'
import ReadinessChart, { weeklyCurve } from '../components/ReadinessChart.jsx'
import './StudioCase.css'

// The HTML's `kindMeta`, minus the per-kind hue: the label names the kind
// exactly, and CaseArt below carries the colour the table was there to supply.
const KIND_LABELS = {
  web: 'Web',
  email: 'Email',
  dash: 'Dashboard',
  ad: 'Campaign',
  deck: 'Deck',
  brand: 'Brand',
  ai: 'AI',
  legal: 'Legal',
}

// One Door A engagement, opened out: what we did, what it moved, and what we
// told them not to buy. The refusal is not an aside — it is the evidence that
// the diagnosis was real, so it gets the inverted card.
export default function StudioCase({ item }) {
  const total = item.commits.length
  const kept = item.commits.filter(Boolean).length
  const missed = total - kept
  const executionIntegrity = Math.round((kept / total) * 100)
  const delta = item.today - item.intake
  const weekly = weeklyCurve(item.intake, item.today, total)

  return (
    <article className="case">
      <header className="case__hero">
        <div className={`case__hero-media${item.img ? '' : ' case__hero-media--empty'}`}>
          {/* A case with no client photograph yet gets the generated motif
              rather than a borrowed one — the flag still says what it is. */}
          {item.img
            ? <img className="case__hero-img" src={item.img} alt="" decoding="async" />
            : (
              <>
                <CaseArt seed={`${item.name}-${item.num}-hero`} accentSeed={item.sector} />
                <span className="case__block-flag">{item.flag}</span>
              </>
            )}
        </div>

        <div className="case__hero-txt">
          <p className="case__eyebrow">{item.num} · {item.sector} · {item.flag}</p>
          <h2 className="case__name">{item.name}</h2>
          <p className="case__tagline">{item.tagline}</p>
        </div>

        <div className="case__services">
          <span className="case__services-cap">Pillars</span>
          <span className="case__chips">
            {item.services.map(s => (
              <span className="case__svc" key={s}>{s}</span>
            ))}
            {/* The pillars we did NOT sell them, kept visible on purpose. */}
            {item.off.map(s => (
              <span className="case__svc case__svc--off" key={s}>{s}</span>
            ))}
          </span>
          {/* Deliberately not a link: the sample cases point at real companies
              whose pages are not ours to send traffic to until they consent. */}
          <span className="case__site" title="Sample placeholder — set the real URL to enable">
            ↗ {item.site}
          </span>
        </div>
      </header>

      <div className="case__grid">
        <section className="case__panel case__panel--tl">
          <h3 className="case__mh">Timeline</h3>
          <ol className="case__timeline">
            {/* Indexed: the template case repeats "Wk _–_" by design. */}
            {item.timeline.map((step, i) => (
              <li key={`${step.week}-${i}`}>
                <span className="case__wk">{step.week}</span>
                <span>{step.body}</span>
              </li>
            ))}
          </ol>
          <figure className="case__quote">
            <blockquote>“{item.quote}”</blockquote>
            <figcaption>· {item.flag}</figcaption>
          </figure>
        </section>

        <section className="case__panel case__panel--as">
          <h3 className="case__mh">Assets delivered</h3>
          <ul className="case__assets">
            {item.assets.map((asset, i) => (
              <li key={`${asset}-${i}`}>{asset}</li>
            ))}
          </ul>
          <h3 className="case__mh case__mh--spaced">Results</h3>
          <div className="case__results">
            {item.results.map((result, i) => (
              <div className="case__result" key={`${result.label}-${i}`}>
                <b>{result.value}</b>
                <span>{result.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="case__panel case__panel--sc">
          <div className="case__strip">
            <div className="case__stat">
              <span className="case__stat-lab">Readiness now</span>
              <b className="case__stat-big">{item.today}<small>/100</small></b>
              <span className="case__stat-sub">+{delta} over {total} wks</span>
            </div>
            <div className="case__stat">
              <span className="case__stat-lab">Exec. integrity</span>
              <b className="case__stat-big">{executionIntegrity}<small>%</small></b>
              <span className="case__stat-sub">{kept}/{total} kept</span>
            </div>
            <div className="case__stat">
              <span className="case__stat-lab">Commitments</span>
              <b className="case__stat-big">{kept}<small>/{total}</small></b>
              <span className="case__stat-sub">{missed} missed week{missed === 1 ? '' : 's'}</span>
            </div>
          </div>

          <div className="case__chart">
            <span className="case__cap">Readiness score, week by week</span>
            <ReadinessChart
              weekly={weekly}
              caption={`Readiness ${item.intake} at intake rising to ${item.today} today`}
            />
          </div>

          <div className="case__commits">
            <span className="case__cap case__cap--split">
              <span>Weekly commitment</span>
              <span>W1 → W{total}</span>
            </span>
            <div className="case__commit-row">
              {item.commits.map((week, i) => (
                <span
                  className={`case__week${week ? ' case__week--kept' : ' case__week--missed'}`}
                  key={i}
                  title={`Week ${i + 1}: ${week ? 'kept' : 'missed'}`}
                >
                  {week ? '✓' : '✕'}
                </span>
              ))}
            </div>
            <div className="case__legend">
              <span><i className="case__key case__key--kept" />Kept</span>
              <span><i className="case__key case__key--missed" />Missed</span>
            </div>
          </div>
        </section>

        <section className="case__refused">
          <h3 className="case__refused-h">◇ What we refused to do</h3>
          <p>{item.refused}</p>
        </section>

        <section className="case__intake">
          <div className="case__intake-cell">
            <span>At intake</span>
            <b>{item.intake}</b>
          </div>
          <span className="case__intake-arrow" aria-hidden="true">→</span>
          <div className="case__intake-cell">
            <span>Today</span>
            <b className="case__intake-now">{item.today}</b>
          </div>
        </section>
      </div>

      <h3 className="case__block-h">
        Selected creatives <span className="case__block-flag">{item.flag}</span>
      </h3>
      <div className="case__creatives">
        {item.creatives.map((creative, i) => (
          <figure className="case__cw" key={`${creative.name}-${i}`}>
            <div className="case__cw-thumb">
              {/* Generated, not photographed. The seed carries the case name so
                  two projects never draw the same set of four. */}
              <CaseArt seed={`${item.name}-${creative.name}-${i}`} accentSeed={creative.kind} />
              <span className="case__cw-kind">{KIND_LABELS[creative.kind] ?? KIND_LABELS.web}</span>
            </div>
            <figcaption>{creative.name}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  )
}
