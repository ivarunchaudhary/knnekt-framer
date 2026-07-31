import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import content from '../content.js'
import './Field.css'

export default function Field() {
  const { index, subtitle, quip, headline, body, posts } = content.field

  return (
    <section className="sec-field">
      <div className="sec-field__inner">
        <SectionHeader index={index} subtitle={subtitle} quip={quip} />

        <Reveal variant="rise" className="sec-field__lead">
          <h2 className="sec-field__heading">{headline}</h2>
          <p className="sec-field__intro">{body}</p>
        </Reveal>

        <Reveal variant="stagger" className="sec-field__posts">
          {posts.map(post => (
            <RevealItem
              as="a"
              key={post.num}
              href={post.href}
              className="sec-field__post"
            >
              <img
                className="sec-field__post-media"
                src={post.img}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="sec-field__post-num">{post.num}</span>
              <span className="sec-field__post-title">{post.title}</span>
              <span className="sec-field__post-tag">{post.tag}</span>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
