/* ---------- scoring (pure) — ported verbatim from konnekt-website-2.html ---------- */
import { CONFIG, PILLARS, Q, IDX, NECK_ORDER } from './data.js'

export function compute(ans) {
  const raw = [0, 0, 0, 0, 0, 0]
  Q.forEach((q, i) => { if (typeof q.p === 'number' && ans[i] !== null) raw[q.p] += q.o[ans[i]][1] })
  const pct = raw.map(r => Math.round(r / 20 * 100))
  const rawTotal = raw.reduce((a, b) => a + b, 0)
  const overall = Math.round(rawTotal / 120 * 100)
  const gi = k => Q.findIndex(q => q.p === k)
  const g1 = ans[gi('g1')], g2 = ans[gi('g2')], g3 = ans[gi('g3')]
  const gates = []
  if (g1 === 0) gates.push('COMMITMENT')
  if (g2 === 0) gates.push('CAPITAL')
  if (raw[IDX.evidence] <= CONFIG.DEMAND_GATE_RAW && raw[IDX.traction] <= CONFIG.DEMAND_GATE_RAW) gates.push('DEMAND')
  const ranked = NECK_ORDER.slice().sort((a, b) => pct[a] - pct[b] || NECK_ORDER.indexOf(a) - NECK_ORDER.indexOf(b))
  const primary = ranked[0]
  let secondary = ranked[1]
  if (pct[secondary] >= Math.max(...pct) - 10) secondary = null
  const hi = pct.indexOf(Math.max(...pct)), lo = primary
  const othersAtLeast = (n, skip) => pct.every((v, i) => i === skip || v >= n)
  let arch
  if (overall < CONFIG.THRESHOLD_STOP) arch = 'Explorer'
  else if (Math.min(...pct) >= 70) arch = 'Scaler'
  else if (lo === IDX.ops && (pct[IDX.evidence] >= 60 || pct[IDX.traction] >= 60)) arch = 'Operator'
  else if ((lo === IDX.evidence || lo === IDX.traction) && hi === IDX.product) arch = 'Builder'
  else if ((lo === IDX.evidence || lo === IDX.traction) && hi === IDX.clarity) arch = 'Visionary'
  else if ((lo === IDX.investment || lo === IDX.ops) && othersAtLeast(55, lo)) arch = 'Architect'
  else if (lo === IDX.evidence || lo === IDX.traction) arch = 'Visionary'
  else arch = 'Builder'
  let route
  if (gates.includes('COMMITMENT')) route = 'STOP'
  else if (overall < CONFIG.THRESHOLD_STOP) route = 'STOP'
  else if (gates.includes('DEMAND')) route = 'B'
  else if (gates.includes('CAPITAL')) route = 'B'
  else if (overall >= CONFIG.THRESHOLD_DOOR_A && g3 !== 0) route = 'A'
  else if (overall >= CONFIG.THRESHOLD_DOOR_A && g3 === 0) route = 'WAIT'
  else route = 'B'
  if (route === 'WAIT') gates.push('RESOURCING')
  const unlock = new Date(Date.now() + CONFIG.RETAKE_LOCKOUT_DAYS * 864e5)
  return { raw, pct, rawTotal, overall, gates, primary, secondary, arch, route, g1, g2, g3, unlock, ans }
}

const GATE_LABELS = { g1: 'Weekly commitment', g2: 'Capital position', g3: 'Monthly investment budget' }
// Short column headers for each question, in Q order. Used by the Sheet webhook.
const ANSWER_LABELS = Q.map(q => (typeof q.p === 'number' ? q.sub : GATE_LABELS[q.p]))

export function payload(R, identity, optin, event) {
  const pillars = {}
  PILLARS.forEach((p, i) => { pillars[p.key] = { raw: R.raw[i], pct: R.pct[i] } })
  // Full text of the option each person chose, per question (blank if unanswered).
  const answers = Q.map((q, i) => (R.ans && R.ans[i] != null ? q.o[R.ans[i]][0] : ''))
  return {
    event: event || 'result', instrument_version: CONFIG.INSTRUMENT_VERSION, name: identity.name, email: identity.email,
    answers, answer_labels: ANSWER_LABELS,
    overall_readiness: R.overall, raw_total: R.rawTotal, pillars, archetype: R.arch,
    primary_bottleneck: PILLARS[R.primary].key, secondary_bottleneck: R.secondary === null ? null : PILLARS[R.secondary].key,
    gates_fired: R.gates, verdict_auto: { STOP: 'STOP', B: 'DOOR_B', A: 'DOOR_A', WAIT: 'WAIT' }[R.route],
    g1_hours: ['<5', '5-20', '20-40', '40+'][R.g1], g2_capital: ['neither', 'funding_only', 'revenue_only', 'both'][R.g2],
    g3_band: ['below_floor', '60k-1L', '1L-2L', '2L+'][R.g3], community_optin: !!optin,
    retake_unlock_at: R.route === 'STOP' ? R.unlock.toISOString() : null, submitted_at: new Date().toISOString(),
  }
}

export function post(body) {
  if (!CONFIG.WEBHOOK_URL) { console.log('[webhook]', body); return }
  // text/plain keeps this a "simple" request — no CORS preflight, which Google Apps Script can't answer.
  fetch(CONFIG.WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), keepalive: true }).catch(() => {})
}

export function postIdentity(identity) {
  post({ event: 'identity', instrument_version: CONFIG.INSTRUMENT_VERSION, name: identity.name, email: identity.email, submitted_at: new Date().toISOString() })
}

export function postResult(R, identity, optin) {
  post(payload(R, identity, optin, 'result'))
}

export function downloadReport(computed, identity, optin) {
  if (!CONFIG.PDF_SERVICE_URL) { window.print(); return }
  fetch(CONFIG.PDF_SERVICE_URL, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload(computed, identity, optin, 'report')),
  }).then(r => r.json())
    .then(d => { if (d && d.url) window.open(d.url, '_blank'); else window.print() })
    .catch(() => window.print())
}

export const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
