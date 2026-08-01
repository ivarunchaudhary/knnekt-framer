import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import content from '../content.js'
import './Trust.css'

// [03] Why founders trust us — three numbered reasons beside the portrait.
export default function Trust() {
  const { index, subtitle, quip, items, portrait, avatars } = content.trust

  return (
    <section className="sec-trust">
      <div className="sec-trust__inner">
        <SectionHeader index={index} subtitle={subtitle} quip={quip} />

        <div className="sec-trust__row">
          <Reveal variant="rise" className="sec-trust__card sec-trust__portrait-card">
            <img
              className="sec-trust__portrait"
              src={portrait}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <ul className="sec-trust__avatars" aria-hidden="true">
              {avatars.map(src => (
                <li key={src}>
                  <img className="sec-trust__avatar" src={src} alt="" width="36" height="36" loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="stagger" className="sec-trust__list">
            {items.map(item => (
              <RevealItem as="article" key={item.num} className="sec-trust__item">
                <span className="sec-trust__num">{item.num}</span>
                <div>
                  <h3 className="sec-trust__title">{item.title}</h3>
                  <p className="sec-trust__body">{item.body}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
