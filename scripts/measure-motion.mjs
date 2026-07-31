// Measure the live site's motion so the replica's timings stop being guesses:
//   - the dominant transition/animation durations and easing curves
//   - the marquee's scroll speed in px/sec
//   - the hero ghost headline's rotation interval
//
//   node scripts/measure-motion.mjs [url]
import { chromium } from 'playwright'

const URL = process.argv[2] ?? 'https://knnekt.framer.website'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(URL, { waitUntil: 'networkidle' })

const curves = await page.evaluate(() => {
  const seen = new Map()
  for (const el of document.querySelectorAll('*')) {
    const cs = getComputedStyle(el)
    if (cs.transitionDuration !== '0s') {
      const k = `transition ${cs.transitionDuration} ${cs.transitionTimingFunction}`
      seen.set(k, (seen.get(k) ?? 0) + 1)
    }
    if (cs.animationDuration !== '0s' && cs.animationName !== 'none') {
      const k = `animation ${cs.animationDuration} ${cs.animationTimingFunction} (${cs.animationName})`
      seen.set(k, (seen.get(k) ?? 0) + 1)
    }
  }
  return [...seen.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14)
})

console.log('=== most common durations / easings on the live site ===')
for (const [k, n] of curves) console.log(`${String(n).padStart(4)}x  ${k}`)

// Marquee speed: track one mantra's x over a known interval.
const speed = await page.evaluate(async () => {
  // Scroll the first mantra band into view — off-screen marquees may be paused.
  const nodes = [...document.querySelectorAll('*')].filter(
    el => el.children.length === 0 && /WE MOVE SCOPE, NOT PRICE/.test(el.textContent ?? ''),
  )
  if (!nodes.length) return null
  const el = nodes[0]
  el.scrollIntoView({ block: 'center' })
  await new Promise(r => setTimeout(r, 800))
  const x1 = el.getBoundingClientRect().x
  await new Promise(r => setTimeout(r, 2000))
  const x2 = el.getBoundingClientRect().x
  return { x1: Math.round(x1), x2: Math.round(x2), pxPerSec: Math.round((x1 - x2) / 2) }
})
console.log('\n=== marquee ===')
console.log(speed ? `${speed.x1} -> ${speed.x2} over 2s = ${speed.pxPerSec} px/sec leftward` : 'mantra node not found')

// Ghost headline: sample the 40px hero element and time value changes.
const ghost = await page.evaluate(async () => {
  // The live ghost is split into per-word spans, so read the nearest
  // ancestor that holds the whole line rather than a leaf.
  const isGhost = el => {
    if (Math.round(parseFloat(getComputedStyle(el).fontSize)) !== 40) return false
    const t = (el.textContent ?? '').replace(/\s+/g, ' ').trim()
    return /^(WE TELL YOU|WE MOVE SCOPE|WE SAY NO|ONE PARTNER)/.test(t) && t.length > 8
  }
  const samples = []
  const start = Date.now()
  while (Date.now() - start < 22000) {
    const el = [...document.querySelectorAll('*')].find(isGhost)
    const t = el?.textContent?.trim() ?? null
    if (t && (!samples.length || samples[samples.length - 1].text !== t)) {
      samples.push({ text: t, at: Date.now() - start })
    }
    await new Promise(r => setTimeout(r, 120))
  }
  return samples
})
console.log('\n=== hero ghost rotation (22s window) ===')
for (const s of ghost) console.log(`${String(s.at).padStart(6)}ms  ${s.text}`)
if (ghost.length > 2) {
  const gaps = ghost.slice(1).map((s, i) => s.at - ghost[i].at)
  console.log(`intervals: ${gaps.join(', ')}ms  — median ${gaps.sort((a, b) => a - b)[Math.floor(gaps.length / 2)]}ms`)
}

await browser.close()
