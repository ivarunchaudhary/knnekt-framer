import Hero from '../sections/Hero.jsx'
import MarqueeStrip from '../sections/MarqueeStrip.jsx'
import Doors from '../sections/Doors.jsx'
import ScoreSection from '../sections/ScoreSection.jsx'
import Trust from '../sections/Trust.jsx'
import Pillars from '../sections/Pillars.jsx'
import Process from '../sections/Process.jsx'
import WhyUs from '../sections/WhyUs.jsx'
import Difference from '../sections/Difference.jsx'
import Proof from '../sections/Proof.jsx'
import Testimonials from '../sections/Testimonials.jsx'
import Founder from '../sections/Founder.jsx'
import Faq from '../sections/Faq.jsx'
import Insights from '../sections/Insights.jsx'
import FinalCta from '../sections/FinalCta.jsx'

// Running order transcribed from ../../konnekt-website-2.html — hero, the
// mantra band, then sections [01] through [11], the founder's message and the
// closing CTA. The Framer site's order (metrics -> proof -> pillars -> ...)
// and its Metrics/ScoreCta bands are gone with it: the HTML has no metrics
// band, and its "not sure which door" CTA lives inside [01] instead.
export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <Doors />
      <ScoreSection />
      <Trust />
      <Pillars />
      <MarqueeStrip />
      <Process />
      <WhyUs />
      <Difference />
      <Proof />
      <Testimonials />
      <Founder />
      <Faq />
      <Insights />
      <FinalCta />
    </>
  )
}
