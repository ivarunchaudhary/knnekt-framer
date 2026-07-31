// Dump every text node in a y-range of the live site (or the replica) with its
// full computed type spec, plus the box of each element that has a visible
// background/border in that range.
//
//   node scripts/probe-range.mjs <yMin> <yMax> [url] [viewportWidth]
import { chromium } from 'playwright'

const yMin = Number(process.argv[2] ?? 0)
const yMax = Number(process.argv[3] ?? 99999)
const target = process.argv[4] ?? 'https://knnekt.framer.website'
const width = Number(process.argv[5] ?? 1440)

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width, height: 900 } })
await page.goto(target, { waitUntil: 'networkidle' })
await page.evaluate(async () => {
  const step = window.innerHeight / 2
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y)
    await new Promise(r => setTimeout(r, 120))
  }
  window.scrollTo(0, 0)
  await new Promise(r => setTimeout(r, 1000))
})

const { text, boxes } = await page.evaluate(([lo, hi]) => {
  const text = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  let n
  while ((n = walker.nextNode())) {
    const t = n.textContent.replace(/\s+/g, ' ').trim()
    if (!t) continue
    const el = n.parentElement
    const r = el.getBoundingClientRect()
    const y = Math.round(r.y + window.scrollY)
    if (y < lo || y > hi) continue
    const cs = getComputedStyle(el)
    text.push({
      t: t.slice(0, 70), y, x: Math.round(r.x), w: Math.round(r.width), h: Math.round(r.height),
      fs: cs.fontSize, fw: cs.fontWeight, ff: cs.fontFamily.split(',')[0].replace(/["']/g, ''),
      lh: cs.lineHeight, ls: cs.letterSpacing, color: cs.color, tt: cs.textTransform, ta: cs.textAlign,
    })
  }
  const boxes = []
  for (const el of document.querySelectorAll('*')) {
    const r = el.getBoundingClientRect()
    const y = Math.round(r.y + window.scrollY)
    if (y < lo || y > hi || r.width < 30 || r.height < 20) continue
    const cs = getComputedStyle(el)
    const hasBg = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent'
    const hasBorder = parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderBottomWidth) > 0
    if (!hasBg && !hasBorder && cs.position !== 'sticky') continue
    boxes.push({
      y, x: Math.round(r.x), w: Math.round(r.width), h: Math.round(r.height),
      bg: cs.backgroundColor, radius: cs.borderRadius, pos: cs.position, top: cs.top, z: cs.zIndex,
      border: hasBorder ? `${cs.borderTopWidth} ${cs.borderTopColor} / ${cs.borderBottomWidth} ${cs.borderBottomColor}` : '',
      pad: `${cs.paddingTop} ${cs.paddingRight} ${cs.paddingBottom} ${cs.paddingLeft}`,
      txt: (el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 45),
    })
  }
  return { text: text.sort((a, b) => a.y - b.y || a.x - b.x), boxes: boxes.sort((a, b) => a.y - b.y || a.x - b.x) }
}, [yMin, yMax])

console.log(`=== TEXT @${width}px, y ${yMin}-${yMax} (${text.length}) ===`)
for (const r of text) {
  console.log(
    `y${String(r.y).padStart(5)} x${String(r.x).padStart(4)} ${String(r.w).padStart(4)}x${String(r.h).padStart(3)} ` +
      `${r.fs.padStart(7)}/${r.fw} lh${r.lh.padStart(7)} ls${r.ls.padStart(8)} ${r.ff.padEnd(10)} ${r.color.padEnd(17)} ${r.tt.padEnd(9)} ${r.ta.padEnd(6)} "${r.t}"`,
  )
}
console.log(`\n=== BOXES (${boxes.length}) ===`)
for (const b of boxes) {
  console.log(
    `y${String(b.y).padStart(5)} x${String(b.x).padStart(4)} ${String(b.w).padStart(4)}x${String(b.h).padStart(3)} ` +
      `${b.pos.padEnd(8)}top:${String(b.top).padEnd(7)}z${String(b.z).padEnd(4)} bg:${b.bg.padEnd(22)} r:${b.radius.padEnd(8)} pad:${b.pad.padEnd(28)} ${b.border} "${b.txt}"`,
  )
}

await browser.close()
