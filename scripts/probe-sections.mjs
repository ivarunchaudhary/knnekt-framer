// Targeted probe of the live site's Hero / Pillars / Process regions.
//   - full computed type spec for every text node in the hero
//   - sticky/position behaviour of the four "what we do" pillar cards,
//     sampled across the scroll range that contains them
//   - the process ("4 steps") block's layout: element boxes, not just text
//   - every <img>/background-image with its rendered box, so we know where
//     imagery actually belongs
//
//   node scripts/probe-sections.mjs [url]
import { chromium } from 'playwright'
import { writeFileSync } from 'node:fs'

const TARGET = process.argv[2] ?? 'https://knnekt.framer.website'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(TARGET, { waitUntil: 'networkidle' })
await page.evaluate(async () => {
  const step = window.innerHeight / 2
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y)
    await new Promise(r => setTimeout(r, 120))
  }
  window.scrollTo(0, 0)
  await new Promise(r => setTimeout(r, 1200))
})

const out = {}

// ---- 1. Hero typography, absolute page coords ----
out.hero = await page.evaluate(() => {
  const rows = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  let n
  while ((n = walker.nextNode())) {
    const text = n.textContent.replace(/\s+/g, ' ').trim()
    if (!text) continue
    const el = n.parentElement
    const r = el.getBoundingClientRect()
    const y = r.y + window.scrollY
    if (y > 1200) continue // hero region only
    const cs = getComputedStyle(el)
    rows.push({
      text: text.slice(0, 60),
      y: Math.round(y),
      x: Math.round(r.x),
      w: Math.round(r.width),
      h: Math.round(r.height),
      fs: cs.fontSize,
      fw: cs.fontWeight,
      ff: cs.fontFamily.split(',')[0].replace(/["']/g, ''),
      lh: cs.lineHeight,
      ls: cs.letterSpacing,
      color: cs.color,
      tt: cs.textTransform,
      ta: cs.textAlign,
      opacity: cs.opacity,
    })
  }
  return rows.sort((a, b) => a.y - b.y || a.x - b.x)
})

// ---- 2. Locate the pillar cards and the process steps by their copy ----
const anchors = await page.evaluate(() => {
  const find = re => {
    const hits = []
    for (const el of document.querySelectorAll('*')) {
      const t = (el.textContent ?? '').replace(/\s+/g, ' ').trim()
      if (re.test(t) && t.length < 400) hits.push({ el, t })
    }
    // innermost match
    return hits.filter(h => !hits.some(o => o !== h && h.el.contains(o.el)))
  }
  const tag = (el, label) => {
    el.setAttribute('data-probe', label)
    const r = el.getBoundingClientRect()
    return { label, y: Math.round(r.y + window.scrollY), h: Math.round(r.height), w: Math.round(r.width), x: Math.round(r.x) }
  }
  const res = { pillars: [], steps: [], headings: [] }

  // section headings, to establish region boundaries
  for (const h of document.querySelectorAll('h1,h2,h3,h4')) {
    const r = h.getBoundingClientRect()
    res.headings.push({
      tag: h.tagName,
      text: (h.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 70),
      y: Math.round(r.y + window.scrollY),
      h: Math.round(r.height),
      fs: getComputedStyle(h).fontSize,
    })
  }
  return res
})
out.headings = anchors.headings

// ---- 3. Every image on the page, with its rendered box ----
out.images = await page.evaluate(() => {
  const rows = []
  for (const img of document.querySelectorAll('img')) {
    const r = img.getBoundingClientRect()
    if (r.width < 12 || r.height < 12) continue
    rows.push({
      src: (img.currentSrc || img.src).slice(0, 200),
      alt: img.alt,
      y: Math.round(r.y + window.scrollY),
      x: Math.round(r.x),
      w: Math.round(r.width),
      h: Math.round(r.height),
      fit: getComputedStyle(img).objectFit,
      radius: getComputedStyle(img).borderRadius,
    })
  }
  for (const el of document.querySelectorAll('*')) {
    const bg = getComputedStyle(el).backgroundImage
    if (!bg || bg === 'none' || !bg.includes('url(')) continue
    const r = el.getBoundingClientRect()
    if (r.width < 40 || r.height < 40) continue
    rows.push({
      src: bg.slice(0, 200),
      bg: true,
      y: Math.round(r.y + window.scrollY),
      x: Math.round(r.x),
      w: Math.round(r.width),
      h: Math.round(r.height),
      radius: getComputedStyle(el).borderRadius,
    })
  }
  return rows.sort((a, b) => a.y - b.y)
})

// ---- 4. Sticky / position:sticky scan across the whole document ----
out.sticky = await page.evaluate(() => {
  const rows = []
  for (const el of document.querySelectorAll('*')) {
    const cs = getComputedStyle(el)
    if (cs.position !== 'sticky' && cs.position !== 'fixed') continue
    const r = el.getBoundingClientRect()
    if (r.height < 20) continue
    rows.push({
      position: cs.position,
      top: cs.top,
      y: Math.round(r.y + window.scrollY),
      h: Math.round(r.height),
      w: Math.round(r.width),
      z: cs.zIndex,
      text: (el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 70),
    })
  }
  return rows
})

out.docHeight = await page.evaluate(() => document.documentElement.scrollHeight)

const path = new globalThis.URL('./live-sections.json', import.meta.url).pathname
writeFileSync(path, JSON.stringify(out, null, 2))
console.log(`docHeight ${out.docHeight}`)
console.log(`\n=== HERO text nodes (${out.hero.length}) ===`)
for (const r of out.hero) {
  console.log(
    `y${String(r.y).padStart(4)} x${String(r.x).padStart(4)} w${String(r.w).padStart(4)} ` +
      `${r.fs.padStart(6)}/${r.fw} lh${r.lh.padStart(7)} ls${r.ls.padStart(8)} ${r.ff.padEnd(11)} ${r.color.padEnd(17)} ${r.tt.padEnd(9)} ${r.ta.padEnd(6)} "${r.text}"`,
  )
}
console.log(`\n=== HEADINGS (${out.headings.length}) ===`)
for (const h of out.headings) console.log(`y${String(h.y).padStart(5)} ${h.tag} ${h.fs.padStart(6)} "${h.text}"`)
console.log(`\n=== IMAGES (${out.images.length}) ===`)
for (const i of out.images) {
  console.log(`y${String(i.y).padStart(5)} x${String(i.x).padStart(4)} ${String(i.w).padStart(4)}x${String(i.h).padStart(4)} r${i.radius} ${i.bg ? '[bg] ' : ''}${i.src}`)
}
console.log(`\n=== STICKY / FIXED (${out.sticky.length}) ===`)
for (const s of out.sticky) console.log(`${s.position.padEnd(6)} top:${String(s.top).padEnd(7)} y${String(s.y).padStart(5)} ${s.w}x${s.h} z${s.z} "${s.text}"`)
console.log(`\nwrote ${path}`)

await browser.close()
