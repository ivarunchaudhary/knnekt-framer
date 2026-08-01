import Reveal from '../components/Reveal.jsx'
import content from '../content.js'
import './Founder.css'

// The founder's message. The only section in the HTML with no bracketed index,
// so it carries no SectionHeader either.
export default function Founder() {
  const { headline, paragraphs, closing } = content.founder

  return (
    <section className="sec-founder" id="founder">
      <div className="sec-founder__inner">
        <Reveal variant="rise" className="sec-founder__row">
          <h2 className="sec-founder__headline">
            {headline.map(line => (
              <span className="sec-founder__headline-line" key={line}>{line}</span>
            ))}
          </h2>

          <div className="sec-founder__body">
            {paragraphs.map(p => <p key={p}>{p}</p>)}
            <p>
              {closing.before}
              <em className="sec-founder__emphasis">{closing.emphasis}</em>
              {closing.after}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
