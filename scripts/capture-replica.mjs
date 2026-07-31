// Capture the replica's rendered geometry the same way scripts/section-specs.json
// captured the live site, so the two can be diffed numerically.
//
//   node scripts/capture-replica.mjs [url] [outfile]
//
// Defaults to the dev server at 1440x900 and writes scripts/replica-specs.json.
import { chromium } from 'playwright'
import { writeFile } from 'node:fs/promises'

const URL = process.argv[2] ?? 'http://localhost:5174/'
const OUT = process.argv[3] ?? 'scripts/replica-specs.json'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })

const consoleErrors = []
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') consoleErrors.push(`${m.type()}: ${m.text()}`) })
page.on('pageerror', e => consoleErrors.push(`pageerror: ${e.message}`))
const failedRequests = []
page.on('requestfailed', r => failedRequests.push(`${r.url()} — ${r.failure()?.errorText}`))
const externalRequests = []
page.on('request', r => {
  const u = r.url()
  if (/framerusercontent\.com|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(u)) externalRequests.push(u)
})

await page.goto(URL, { waitUntil: 'networkidle' })

// Scroll the whole page so every scroll-triggered reveal and counter settles,
// then return to the top so absolute y values are page coordinates.
await page.evaluate(async () => {
  const step = window.innerHeight / 2
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y)
    await new Promise(r => setTimeout(r, 180))
  }
  window.scrollTo(0, document.body.scrollHeight)
  await new Promise(r => setTimeout(r, 1200))
  window.scrollTo(0, 0)
  await new Promise(r => setTimeout(r, 400))
})

const dump = await page.evaluate(() => {
  const out = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  let node
  while ((node = walker.nextNode())) {
    const text = node.textContent.trim()
    if (!text) continue
    const el = node.parentElement
    if (!el) continue
    // Screen-reader-only copies (e.g. Marquee's accessible list) have no
    // visual geometry to compare — skip them or they shadow the real nodes.
    if (el.closest('.visually-hidden')) continue
    const range = document.createRange()
    range.selectNodeContents(node)
    const r = range.getBoundingClientRect()
    if (!r.width && !r.height) continue
    const cs = getComputedStyle(el)
    out.push({
      text,
      y: Math.round(r.top + window.scrollY),
      x: Math.round(r.left),
      w: Math.round(r.width),
      h: Math.round(r.height),
      fs: Math.round(parseFloat(cs.fontSize)),
      fw: cs.fontWeight,
      ff: cs.fontFamily.split(',')[0].replace(/["']/g, ''),
      color: cs.color,
      ls: cs.letterSpacing,
      lh: cs.lineHeight,
      tt: cs.textTransform,
      ta: cs.textAlign,
    })
  }

  const fonts = [...document.fonts].map(f => `${f.family} ${f.weight} ${f.status}`)

  return {
    docHeight: document.documentElement.scrollHeight,
    text: out,
    fonts: [...new Set(fonts)].sort(),
    headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => `${h.tagName} ${h.textContent.trim().slice(0, 48)}`),
    imgs: [...document.querySelectorAll('img')].map(i => ({ alt: i.alt, w: i.naturalWidth, src: i.currentSrc.split('/').pop() })),
  }
})

await page.screenshot({ path: 'scripts/replica-full.png', fullPage: true })

await writeFile(OUT, JSON.stringify({ viewport: 1440, url: URL, consoleErrors, failedRequests, externalRequests, ...dump }, null, 1))
console.log(`docHeight ${dump.docHeight}  textNodes ${dump.text.length}`)
console.log(`console issues: ${consoleErrors.length}`, consoleErrors.slice(0, 12))
console.log(`failed requests: ${failedRequests.length}`, failedRequests.slice(0, 5))
console.log(`external requests: ${externalRequests.length}`, externalRequests.slice(0, 5))
console.log('fonts:', dump.fonts)
await browser.close()
