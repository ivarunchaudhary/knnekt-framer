import Hero from '../sections/Hero.jsx'
import MarqueeStrip from '../sections/MarqueeStrip.jsx'
import Metrics from '../sections/Metrics.jsx'
import Proof from '../sections/Proof.jsx'
import Pillars from '../sections/Pillars.jsx'
import Difference from '../sections/Difference.jsx'
import ScoreCta from '../sections/ScoreCta.jsx'
import Process from '../sections/Process.jsx'
import Trust from '../sections/Trust.jsx'
import Field from '../sections/Field.jsx'
import Faq from '../sections/Faq.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      {/* The mantra band recurs exactly twice on the live page — measured at
          y=948 (between Hero and Metrics) and y=3642 (between Proof and
          Pillars). Both are the same four strings from content.marquee. */}
      <MarqueeStrip />
      <Metrics />
      <Proof />
      <MarqueeStrip />
      <Pillars />
      <Difference />
      <ScoreCta />
      <Process />
      <Trust />
      <Field />
      <Faq />
    </>
  )
}
