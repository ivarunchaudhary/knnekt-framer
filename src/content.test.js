import { describe, it, expect } from 'vitest'
import content from './content.js'

const SECTIONS = ['nav','hero','marquee','metrics','proof','pillars',
  'difference','scoreCta','process','trust','field','faq','footer']

describe('content', () => {
  it('has every section', () => {
    for (const key of SECTIONS) expect(content[key]).toBeDefined()
  })

  it('has no placeholder copy', () => {
    const json = JSON.stringify(content)
    expect(json).not.toMatch(/TODO|TBD|Lorem|placeholder/i)
  })

  it('books calls at the real cal.com link', () => {
    expect(content.nav.cta.href).toBe('https://cal.com/knnekt-studio-c2igyl/30min')
  })

  it('has non-zero metric values', () => {
    const nums = content.metrics.stats.map(s => Number(String(s.value).replace(/\D/g, '')))
    expect(nums.some(n => n > 0)).toBe(true)
  })

  it('has four pillars, each with tags', () => {
    expect(content.pillars.items).toHaveLength(4)
    for (const p of content.pillars.items) expect(p.tags.length).toBeGreaterThan(0)
  })

  it('has seven difference rows', () => {
    expect(content.difference.rows).toHaveLength(7)
  })

  it('has four process steps', () => {
    expect(content.process.steps).toHaveLength(4)
  })

  it('has five FAQ items with answers', () => {
    expect(content.faq.items).toHaveLength(5)
    for (const f of content.faq.items) expect(f.a.length).toBeGreaterThan(0)
  })

  it('hero ghost rotation reuses the marquee mantras', () => {
    expect(content.hero.ghostRotation).toEqual(content.marquee)
    expect(content.hero.ghostRotation).toHaveLength(4)
  })

  it('has no static hero ghost string', () => {
    expect(content.hero.ghost).toBeUndefined()
  })

  // The first build collapsed the live site's 14px mono header row and its
  // separate 62-94px display headline into one `title` key, which made
  // `title` mean "the quip" in some sections and "the headline" in others.
  // These guard the corrected three-key model.
  const HEADED = ['metrics', 'proof', 'pillars', 'difference', 'process', 'trust', 'field', 'faq']

  it('has no section still carrying the ambiguous title key', () => {
    for (const key of HEADED) expect(content[key].title).toBeUndefined()
  })

  it('gives every section a display headline except FAQ', () => {
    for (const key of HEADED) {
      if (key === 'faq') expect(content.faq.headline).toBeUndefined()
      else expect(content[key].headline).toBeTruthy()
    }
  })

  it('keeps the quip distinct from the display headline', () => {
    for (const key of HEADED) {
      if (!content[key].quip || !content[key].headline) continue
      expect(content[key].quip).not.toBe(content[key].headline)
    }
  })

  it('has the quips recovered from the live capture', () => {
    expect(content.pillars.quip).toBe('FOUR PILLARS')
    expect(content.process.quip).toBe('NO SCOPE CREEP, NO SURPRISES')
    expect(content.trust.quip).toBe('NO SPIN')
    expect(content.field.quip).toBe('READ MORE')
    expect(content.metrics.quip).toBe('TWO DOORS, ONE CALL')
  })

  // Difference is the one section whose live header row is the bracketed
  // index alone.
  it('leaves Difference without a subtitle or quip', () => {
    expect(content.difference.subtitle).toBeUndefined()
    expect(content.difference.quip).toBeUndefined()
  })

  it('renders the Proof headline as two separate lines', () => {
    expect(content.proof.headline).toHaveLength(2)
  })

  // The live band has no button; a stand-in CTA once lived here and shipped a
  // dead href. Guard against it creeping back in as "fidelity".
  it('keeps ScoreCta free of an unsourced CTA', () => {
    expect(content.scoreCta.cta).toBeUndefined()
    expect(JSON.stringify(content)).not.toMatch(/coming-soon/)
  })

  // Every image on the live site has a home in the data. A missing `img`
  // renders a broken tile rather than throwing, so assert them explicitly.
  it('gives every pillar, case and field post its own image', () => {
    for (const item of content.pillars.items) expect(item.img).toBeTruthy()
    for (const item of content.proof.cases) expect(item.img).toBeTruthy()
    for (const post of content.field.posts) expect(post.img).toBeTruthy()
    expect(content.nav.avatar).toBeTruthy()
    expect(content.trust.portrait).toBeTruthy()
    expect(content.trust.avatars).toHaveLength(5)
  })

  // These render as separate line boxes on the live site. Collapsing either
  // back into one string is the same class of defect as the old single
  // `title` key — it looks harmless in the data and wrong on the page.
  it('keeps the multi-line Process intro and Trust body as line arrays', () => {
    expect(content.process.introLines).toHaveLength(3)
    expect(content.process.intro).toBeUndefined()
    expect(content.trust.bodyLines).toHaveLength(2)
    expect(content.trust.body).toBeUndefined()
  })

  it('has the full three-column footer and its credit line', () => {
    expect(content.footer.columns).toHaveLength(3)
    expect(content.footer.ctaLabel).toBe('LETS TALK')
    expect(content.footer.copyright).toMatch(/ALL RIGHTS RESERVED/)
  })
})
