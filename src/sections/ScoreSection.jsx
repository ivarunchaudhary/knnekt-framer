import SectionHeader from '../components/SectionHeader.jsx'
import ReadinessScore from '../pages/ReadinessScore.jsx'
import content from '../content.js'
import './ScoreSection.css'

// [02] The instrument. The HTML runs the whole assessment inline here; this
// embeds the same component the /readiness-score route renders.
export default function ScoreSection() {
  const { index, subtitle, quip } = content.score

  return (
    <section className="sec-score" id="score">
      <div className="sec-score__inner">
        <SectionHeader index={index} subtitle={subtitle} quip={quip} />
        <ReadinessScore embedded />
      </div>
    </section>
  )
}
