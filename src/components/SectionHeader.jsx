import Reveal from './Reveal.jsx'

// The header ritual that opens every section on the live site: one
// hairline-ruled row of three 14px Geist Mono parts in ink — `[0N]` hard
// left, `// SUBTITLE` centred, and a right-aligned quip.
//
// This row carries NO large heading. Sections whose live design has a
// display headline render it themselves, below this row, from
// `content.<section>.headline` — they are separate elements at very
// different type scales (14px here vs 62-94px there) and must not be
// merged. Difference is the one section with neither subtitle nor quip;
// both are optional.
// `quipAs` exists for FAQ, the one section with no display headline: there
// the quip ("GOT QUESTIONS?") is the section's only heading text, so it must
// be a real <h2> or the <h3> questions below it jump a level. Passing
// quipAs="h2" changes the element, never the 14px mono styling.
export default function SectionHeader({ index, subtitle, quip, quipAs: QuipTag = 'span' }) {
  return (
    <Reveal as="header" variant="fade" className="sec-head">
      <span className="sec-head__index">[{index}]</span>
      {subtitle && <span className="sec-head__subtitle">{subtitle}</span>}
      {quip && <QuipTag className="sec-head__quip">{quip}</QuipTag>}
    </Reveal>
  )
}
