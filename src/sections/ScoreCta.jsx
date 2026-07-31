import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import content from '../content.js'
import './ScoreCta.css'

// The live band is exactly two text nodes: the 14px mono label and the 22px
// body paragraph, on the dark surface that runs down from Difference. It has
// no button and no ghosted background echo — both were carried in from the
// plan rather than from the site, and the owner confirmed the band should
// match the live page. The label is the section's `<h2>` so this band is
// reachable when navigating by headings.
export default function ScoreCta() {
  const { headline, body, href } = content.scoreCta

  return (
    <section className="sec-score-cta">
      <div className="sec-score-cta__inner">
        <Reveal variant="rise" className="sec-score-cta__row">
          <h2 className="sec-score-cta__label">
            {/* The band still has no button. The heading itself is the link to
                the Readiness Score, which now lives on this site. */}
            <Link className="sec-score-cta__link" to={href}>{headline}</Link>
          </h2>
          <p className="sec-score-cta__body">{body}</p>
        </Reveal>
      </div>
    </section>
  )
}
