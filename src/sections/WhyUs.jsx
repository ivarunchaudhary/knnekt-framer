import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import content from '../content.js'
import './WhyUs.css'

// [06] Why startups work with us.
export default function WhyUs() {
  const { index, subtitle, quip, headline, items } = content.whyUs

  return (
    <section className="sec-whyus">
      <div className="sec-whyus__inner">
        <SectionHeader index={index} subtitle={subtitle} quip={quip} />
        <Reveal as="h2" variant="rise" className="sec-whyus__headline">{headline}</Reveal>

        <Reveal variant="stagger" className="sec-whyus__grid">
          {items.map(item => (
            <RevealItem as="article" key={item.num} className="sec-whyus__card">
              <span className="sec-whyus__num">{item.num}</span>
              <h3 className="sec-whyus__title">{item.title}</h3>
              <p className="sec-whyus__body">{item.body}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
