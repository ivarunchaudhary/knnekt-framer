import { describe, it, expect } from 'vitest'
import content from './content.js'

// These guard the content model transcribed from ../konnekt-website-2.html.
// They replace the suite written against the Framer site's model, which had
// different sections, a different running order and different copy.

const SECTIONS = [
  'nav', 'hero', 'marquee', 'doors', 'score', 'trust', 'pillars', 'process',
  'whyUs', 'difference', 'proof', 'testimonials', 'founder', 'faq', 'insights',
  'finalCta', 'footer',
]

describe('content', () => {
  it('has every section the HTML carries', () => {
    for (const key of SECTIONS) expect(content[key], key).toBeDefined()
  })

  // The bracketed indices are the reader's map through the page; if one drifts
  // the numbering visibly skips.
  it('numbers the indexed sections [01] through [11] in order', () => {
    const indexed = ['doors', 'score', 'trust', 'pillars', 'process', 'whyUs',
      'difference', 'proof', 'testimonials', 'faq', 'insights']
    expect(indexed.map(k => content[k].index))
      .toEqual(['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'])
  })

  // The founder's message is the one section with no index in the HTML.
  it('leaves the founder message unindexed', () => {
    expect(content.founder.index).toBeUndefined()
  })

  it('routes every call to action at the Readiness Score', () => {
    const score = '/readiness-score'
    expect(content.nav.cta.href).toBe(score)
    expect(content.hero.ctaPrimary.href).toBe(score)
    expect(content.doors.footnote.cta.href).toBe(score)
    expect(content.finalCta.cta.href).toBe(score)
  })

  it('has both doors, each with its price', () => {
    expect(content.doors.items).toHaveLength(2)
    // Door B is listed first in the HTML — the cheaper door leads.
    expect(content.doors.items.map(d => d.door)).toEqual(['Door B', 'Door A'])
    for (const door of content.doors.items) {
      expect(door.price).toMatch(/₹/)
      expect(door.points.length).toBeGreaterThan(0)
    }
  })

  it('has six FAQ items, each with at least one answer paragraph', () => {
    expect(content.faq.items).toHaveLength(6)
    for (const item of content.faq.items) {
      expect(item.q).toBeTruthy()
      expect(Array.isArray(item.a)).toBe(true)
      expect(item.a.length).toBeGreaterThan(0)
    }
  })

  it('has the five reasons, five posts and three quotes', () => {
    expect(content.whyUs.items).toHaveLength(5)
    expect(content.insights.posts).toHaveLength(5)
    expect(content.testimonials.items).toHaveLength(3)
  })

  // The HTML flags every quote as unverified. Dropping that flag would turn
  // sample copy into a claim about real founders.
  it('keeps the sample flag on every testimonial', () => {
    for (const item of content.testimonials.items) {
      expect(item.flag).toBe('· sample')
    }
  })

  it('has all seven difference rows', () => {
    expect(content.difference.rows).toHaveLength(7)
    for (const row of content.difference.rows) {
      expect(row.other).toBeTruthy()
      expect(row.knnekt).toBeTruthy()
    }
  })

  // The Sprint measures kept commitments, not revenue — twelve weeks, one
  // number. A founder short of twelve weeks would silently misreport their
  // execution integrity, and an unflagged one would read as verified.
  it('gives every Sprint founder twelve weeks and a sample flag', () => {
    const { founders } = content.proof.sprint
    expect(founders).toHaveLength(4)
    for (const founder of founders) {
      expect(founder.commits, founder.name).toHaveLength(12)
      expect(['sample', 'template']).toContain(founder.flag)
      expect(founder.portrait).toBeTruthy()
    }
  })

  // Every Studio case is a claim about a real engagement, so it has to carry
  // the evidence the HTML's overlay shows: the twelve commitments, the two
  // readiness readings, and — the line the whole section is built on — what we
  // told them not to buy.
  it('gives every Studio case its scorecard and its refusal', () => {
    const { cases } = content.proof.studio
    expect(cases).toHaveLength(4)
    for (const item of cases) {
      expect(item.commits, item.name).toHaveLength(12)
      expect(item.today).toBeGreaterThan(item.intake)
      expect(item.refused, item.name).toBeTruthy()
      expect(item.timeline.length).toBeGreaterThan(0)
      expect(item.assets.length).toBeGreaterThan(0)
      expect(item.results.length).toBeGreaterThan(0)
      expect(['sample', 'template']).toContain(item.flag)
      // The pillars we sold and the pillars we did not, both named.
      expect(item.services.length + item.off.length).toBe(4)
    }
  })

  // The hero's sample readout only makes its point if one column is short:
  // "most founders don't need what they think they need" is the page's whole
  // argument, and Customers at 6/20 is it.
  it('keeps a visible bottleneck in the hero diagnostic', () => {
    const { pillars, score } = content.hero.diagnostic
    expect(pillars).toHaveLength(5)
    expect(score).toBeLessThan(100)
    const lowest = pillars.reduce((a, b) => (a.pct <= b.pct ? a : b))
    expect(lowest.pct).toBeLessThan(50)
  })

  it('gives every pillar, real case and lead post its own image', () => {
    for (const item of content.pillars.items) expect(item.img).toBeTruthy()
    // The template case ships without artwork deliberately — an empty frame
    // reads as a scaffold, a borrowed photograph reads as a client.
    for (const item of content.proof.studio.cases) {
      if (item.flag !== 'template') expect(item.img, item.name).toBeTruthy()
    }
    expect(content.insights.posts.filter(p => p.img)).toHaveLength(3)
    expect(content.nav.avatar).toBeTruthy()
    expect(content.trust.portrait).toBeTruthy()
    expect(content.trust.avatars).toHaveLength(5)
  })

  it('carries no leftover scaffolding copy', () => {
    // "Placeholder" is excluded deliberately: the insights footnote in the
    // HTML says the posts are placeholders, and that is real copy.
    expect(JSON.stringify(content)).not.toMatch(/TODO|TBD|Lorem ipsum/i)
  })

  it('has dropped the sections the HTML does not have', () => {
    expect(content.metrics).toBeUndefined()
    expect(content.scoreCta).toBeUndefined()
    expect(content.field).toBeUndefined()
  })
})
