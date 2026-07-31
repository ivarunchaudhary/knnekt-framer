// Behavioural checks that reading the source cannot settle:
//   1. Under prefers-reduced-motion, is anything left invisible or collapsed?
//   2. Do the counters reach their final values?
//   3. Is the heading outline well-formed (one h1, no skipped levels)?
//   4. Is the FAQ accordion operable by keyboard alone?
//
//   node scripts/check-a11y.mjs [url]
import { chromium } from 'playwright'

const URL = process.argv[2] ?? 'http://localhost:5174/'
const browser = await chromium.launch()

async function scan(reducedMotion) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion })
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.evaluate(async () => {
    const step = window.innerHeight / 2
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise(r => setTimeout(r, 150))
    }
    await new Promise(r => setTimeout(r, 1500))
  })

  const result = await page.evaluate(() => {
    const invisible = []
    for (const el of document.querySelectorAll('section, section *')) {
      if (!el.textContent.trim()) continue
      if (el.children.length) continue
      if (el.closest('.visually-hidden') || el.closest('[aria-hidden="true"]')) continue
      // A collapsed accordion panel is supposed to have no box. Only count it
      // as a defect if its own trigger says it should be open.
      const panel = el.closest('[id]')
      const owner = panel && document.querySelector(`[aria-controls="${panel.id}"]`)
      if (el.closest('[hidden]') && (!owner || owner.getAttribute('aria-expanded') === 'false')) continue
      const cs = getComputedStyle(el)
      const r = el.getBoundingClientRect()
      const hidden =
        cs.visibility === 'hidden' ||
        parseFloat(cs.opacity) < 0.05 ||
        (r.width === 0 && r.height === 0)
      if (hidden) invisible.push(`${el.className || el.tagName}: ${el.textContent.trim().slice(0, 40)} (opacity ${cs.opacity})`)
    }

    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => +h.tagName[1])
    const skips = []
    for (let i = 1; i < headings.length; i++) {
      if (headings[i] - headings[i - 1] > 1) skips.push(`${headings[i - 1]} -> ${headings[i]} at index ${i}`)
    }

    const counters = [...document.querySelectorAll('section')]
      .flatMap(s => [...s.querySelectorAll('span')])
      .map(s => s.textContent.trim())
      .filter(t => /^\+?\d+(%|x)?$/.test(t) || /→/.test(t))

    return {
      invisible,
      h1Count: document.querySelectorAll('h1').length,
      headingSkips: skips,
      zeroCounters: counters.filter(c => /^\+?0%?$/.test(c)),
      docHeight: document.documentElement.scrollHeight,
    }
  })

  await page.close()
  return result
}

for (const mode of ['no-preference', 'reduce']) {
  const r = await scan(mode)
  console.log(`\n=== prefers-reduced-motion: ${mode} ===`)
  console.log(`docHeight ${r.docHeight}  h1 count ${r.h1Count}`)
  console.log(`heading skips: ${r.headingSkips.length ? r.headingSkips.join(', ') : 'none'}`)
  console.log(`counters stuck at zero: ${r.zeroCounters.length ? r.zeroCounters.join(', ') : 'none'}`)
  console.log(`invisible text nodes: ${r.invisible.length}`)
  for (const i of r.invisible.slice(0, 10)) console.log(`   ${i}`)
}

// Keyboard operability of the FAQ accordion.
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(URL, { waitUntil: 'networkidle' })
const trigger = page.locator('button[aria-expanded]').first()
await trigger.scrollIntoViewIfNeeded()
await trigger.focus()
const before = await trigger.getAttribute('aria-expanded')
await page.keyboard.press('Enter')
await page.waitForTimeout(500)
const afterEnter = await trigger.getAttribute('aria-expanded')
await page.keyboard.press('Space')
await page.waitForTimeout(500)
const afterSpace = await trigger.getAttribute('aria-expanded')
const focusRing = await trigger.evaluate(el => {
  el.focus()
  const cs = getComputedStyle(el)
  return `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`
})
console.log(`\n=== FAQ keyboard ===`)
console.log(`aria-expanded: ${before} -> Enter -> ${afterEnter} -> Space -> ${afterSpace}`)
console.log(`focus outline: ${focusRing}`)

await browser.close()
