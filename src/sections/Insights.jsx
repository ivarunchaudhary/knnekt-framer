import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import content from '../content.js'
import './Insights.css'

// [11] Journal. Replaces the Framer site's "From the field" band: same
// image-led card, five posts instead of three, and the HTML's tag/date/
// excerpt/read-time metadata. Only the first three posts have artwork.
export default function Insights() {
  const { index, subtitle, quip, headline, cadence, posts, footnote } = content.insights

  return (
    <section className="sec-insights" id="insights">
      <div className="sec-insights__inner">
        <SectionHeader index={index} subtitle={subtitle} quip={quip} />

        <Reveal variant="rise" className="sec-insights__lead">
          <h2 className="sec-insights__headline">{headline}</h2>
          <p className="sec-insights__cadence">{cadence}</p>
        </Reveal>

        <Reveal variant="stagger" className="sec-insights__grid">
          {posts.map(post => (
            <RevealItem as="article" key={post.title} className="sec-insights__post">
              <a className="sec-insights__link" href={post.href}>
                {post.img && (
                  <img
                    className="sec-insights__media"
                    src={post.img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <span className="sec-insights__tag">{post.tag}</span>
                <span className="sec-insights__meta">{post.meta}</span>
                <h3 className="sec-insights__title">{post.title}</h3>
                <p className="sec-insights__excerpt">{post.excerpt}</p>
                <span className="sec-insights__read">{post.read} <span aria-hidden="true">→</span></span>
              </a>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal variant="fade" className="sec-insights__footnote">
          <p>{footnote}</p>
        </Reveal>
      </div>
    </section>
  )
}
