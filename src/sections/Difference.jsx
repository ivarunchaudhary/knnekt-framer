import SectionHeader from '../components/SectionHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import content from '../content.js'
import './Difference.css'

export default function Difference() {
  const { index, headline, headers, rows } = content.difference

  return (
    <section className="sec-difference">
      <div className="sec-difference__inner">
        <SectionHeader index={index} />
        <Reveal as="h2" variant="rise" className="sec-difference__headline">{headline}</Reveal>

        <div className="sec-difference__table-scroll">
          <table className="sec-difference__table">
            <caption className="sec-difference__caption">
              How {headers.knnekt} compares to {headers.other.toLowerCase()}, row by row
            </caption>
            <thead>
              <tr>
                <th scope="col" className="sec-difference__head sec-difference__head--other">
                  {headers.other}
                </th>
                <th scope="col" className="sec-difference__head sec-difference__head--knnekt">
                  {headers.knnekt}
                </th>
              </tr>
            </thead>
            <Reveal as="tbody" variant="stagger">
              {rows.map(row => (
                <RevealItem as="tr" key={row.other}>
                  <th scope="row" className="sec-difference__cell sec-difference__cell--other">
                    {row.other}
                  </th>
                  <td className="sec-difference__cell sec-difference__cell--knnekt">
                    <span className="sec-difference__check" aria-hidden="true">✓</span>
                    {row.knnekt}
                  </td>
                </RevealItem>
              ))}
            </Reveal>
          </table>
        </div>
      </div>
    </section>
  )
}
