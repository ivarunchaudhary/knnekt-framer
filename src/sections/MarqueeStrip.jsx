import Marquee from '../components/Marquee.jsx'
import content from '../content.js'
import './MarqueeStrip.css'

export default function MarqueeStrip() {
  return (
    <section className="sec-marquee-strip">
      <Marquee items={content.marquee} speed={32} />
    </section>
  )
}
