// Diff the replica capture against the live-site capture, matching text nodes
// by their string content and reporting per-property mismatches.
//
//   node scripts/diff-specs.mjs
import { readFileSync } from 'node:fs'

const live = JSON.parse(readFileSync('scripts/section-specs.json', 'utf8'))
const mine = JSON.parse(readFileSync('scripts/replica-specs.json', 'utf8'))

const norm = s => s.replace(/[’']/g, "'").replace(/\s+/g, ' ').trim().toLowerCase()

// The live capture splits some elements into per-letter nodes; join runs that
// share a y and font size so they can be matched against whole strings.
function join(nodes) {
  const rows = new Map()
  for (const t of nodes) {
    const key = `${t.y}|${t.fs}|${t.fw}|${t.color}`
    if (!rows.has(key)) rows.set(key, [])
    rows.get(key).push(t)
  }
  const out = []
  for (const group of rows.values()) {
    group.sort((a, b) => a.x - b.x)
    let cur = null
    for (const t of group) {
      if (cur && t.x - (cur.x + cur.w) <= 6) {
        cur.text += t.text
        cur.w = t.x + t.w - cur.x
      } else {
        if (cur) out.push(cur)
        cur = { ...t }
      }
    }
    if (cur) out.push(cur)
  }
  return out
}

const liveNodes = join(Object.values(live.sections).flatMap(s => s.text))
const mineNodes = join(mine.text)

const mineByText = new Map()
for (const t of mineNodes) {
  const k = norm(t.text)
  if (!mineByText.has(k)) mineByText.set(k, [])
  mineByText.get(k).push(t)
}

const px = v => (v === 'normal' ? 0 : parseFloat(v) || 0)

const mismatches = []
const missing = []
let matched = 0

// The marquee is mid-animation in both captures, so its x values are a
// phase artefact rather than a layout difference.
const MANTRA = /^(we tell you when|we move scope|we say no more|one partner in the middle)/

for (const L of liveNodes) {
  const k = norm(L.text)
  if (k.length < 4) continue
  if (MANTRA.test(k)) continue
  const candidates = mineByText.get(k)
  if (!candidates || !candidates.length) { missing.push(L); continue }
  const M = candidates.shift()
  matched++
  const diffs = []
  if (L.fs !== M.fs) diffs.push(`font-size ${M.fs}→${L.fs}`)
  if (L.fw !== M.fw) diffs.push(`weight ${M.fw}→${L.fw}`)
  if (L.ff !== M.ff) diffs.push(`family ${M.ff}→${L.ff}`)
  if (L.color !== M.color) diffs.push(`color ${M.color}→${L.color}`)
  if (Math.abs(px(L.ls) - px(M.ls)) > 0.6) diffs.push(`letter-spacing ${M.ls}→${L.ls}`)
  if (Math.abs(px(L.lh) - px(M.lh)) > 3) diffs.push(`line-height ${M.lh}→${L.lh}`)
  if (L.tt !== M.tt) diffs.push(`text-transform ${M.tt}→${L.tt}`)
  if (Math.abs(L.x - M.x) > 24) diffs.push(`x ${M.x}→${L.x}`)
  if (diffs.length) mismatches.push({ text: L.text.slice(0, 46), liveY: L.y, diffs })
}

console.log(`live nodes ${liveNodes.length}  replica nodes ${mineNodes.length}  matched ${matched}`)
console.log(`docHeight  replica ${mine.docHeight}  live ${live.docHeight}  (${mine.docHeight - live.docHeight})`)

console.log(`\n=== ${mismatches.length} nodes with property mismatches (replica→live) ===`)
for (const m of mismatches.sort((a, b) => a.liveY - b.liveY)) {
  console.log(`y${String(m.liveY).padStart(5)}  ${JSON.stringify(m.text).padEnd(48)} ${m.diffs.join('; ')}`)
}

const realMissing = missing.filter(m => !/^create a free website/i.test(m.text) && m.text.length > 3)
console.log(`\n=== ${realMissing.length} live strings not found in the replica ===`)
for (const m of realMissing.sort((a, b) => a.y - b.y)) {
  console.log(`y${String(m.y).padStart(5)}  fs${String(m.fs).padStart(3)}  ${JSON.stringify(m.text.slice(0, 70))}`)
}
