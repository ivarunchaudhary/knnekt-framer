/* ================= READINESS SCORE v2.0 =================
   Ported verbatim from konnekt-website-2.html.
   Scoring/gates/archetype/routing logic is identical — edit copy here only. */

export const CONFIG = {
  WEBHOOK_URL: 'https://script.google.com/macros/s/AKfycbzhdSP1mwNpL7iiZdA9yjkySZRFpjTO7hCokAwU1-8qk3siZEOGxyhnpmsP03QQCl-O3Q/exec',
  BOOKING_URL: 'https://cal.com/knnekt-studio-c2igyl/30min',
  PDF_SERVICE_URL: '',
  ANNOUNCEMENTS_URL: '',
  PRICE_FLOOR: 60000,
  THRESHOLD_DOOR_A: 65,
  THRESHOLD_STOP: 30,
  RETAKE_LOCKOUT_DAYS: 60,
  DEMAND_GATE_RAW: 6,
  INSTRUMENT_VERSION: 'v2.0',
}

export const PILLARS = [
  { key: 'clarity', label: ['Strategic', 'Clarity'], name: 'Strategic Clarity' },
  { key: 'evidence', label: ['Customer', 'Evidence'], name: 'Customer Evidence' },
  { key: 'product', label: ['Product', 'Execution'], name: 'Product Execution' },
  { key: 'traction', label: ['Commercial', 'Traction'], name: 'Commercial Traction' },
  { key: 'ops', label: ['Operational', 'Readiness'], name: 'Operational Readiness' },
  { key: 'investment', label: ['Investment', 'Readiness'], name: 'Investment Readiness' },
]

export const IDX = { clarity: 0, evidence: 1, product: 2, traction: 3, ops: 4, investment: 5 }
export const NECK_ORDER = [1, 3, 0, 2, 4, 5]

export const Q = [
  { p: 'g1', sec: 0, eyebrow: 'Company context', q: 'What level of weekly commitment does the founding team currently give this venture?', h: '',
    o: [['Occasional — this runs alongside other primary commitments.', 0], ['Part-time — a meaningful but secondary allocation.', 1], ['Substantially full-time across the founding team.', 2], ['Full-time and primary for all founders.', 3]] },
  { p: 'g2', sec: 0, eyebrow: 'Company context', q: "Which statement best describes the venture's current capital position?", h: '',
    o: [['Neither committed customer revenue nor institutional funding.', 0], ['Institutional or angel funding secured; revenue not yet established.', 1], ['Customer revenue established; no institutional funding.', 2], ['Both customer revenue and institutional funding in place.', 3]] },
  { p: 0, sec: 1, sub: 'Customer Definition', q: 'Which statement best describes your understanding of the customer you are building for?', h: '',
    o: [['We are still exploring the problem space.', 0], ['We understand the market segment but are still refining the ideal customer profile.', 3], ['We have a documented ICP validated through direct customer conversations.', 5], ['Our ICP is continuously refined using behavioural and commercial data.', 8]] },
  { p: 0, sec: 1, sub: 'Value Proposition', q: 'Which statement best reflects how your positioning currently holds up in the market?', h: '',
    o: [['Our positioning changes depending on who we are speaking to.', 0], ['We can explain what we do, but customers describe it differently.', 2], ['Customers consistently repeat our value proposition back to us.', 4], ['Customers refer others because they clearly understand our positioning.', 6]] },
  { p: 0, sec: 1, sub: 'Strategic Prioritisation', q: 'If your current roadmap disappeared tomorrow, what would you rebuild it from?', h: '',
    o: [['We would be starting from scratch.', 0], ['We would rebuild from internal assumptions and founder judgment.', 2], ['We would rebuild from documented customer evidence.', 4], ['We would rebuild from observed customer behaviour and commercial data.', 6]] },
  { p: 1, sec: 2, sub: 'Evidence Base', q: 'Which statement best represents the basis of your current customer understanding?', h: '',
    o: [['Our understanding is primarily internal.', 0], ['We have validated through a limited number of conversations, mostly within our network.', 3], ['We have validated through structured conversations with buyers outside our network.', 5], ['We validate continuously, and can quote the exact language buyers use.', 8]] },
  { p: 1, sec: 2, sub: 'Objection Intelligence', q: 'What best describes your understanding of why prospective buyers decline?', h: '',
    o: [['No one has declined — we have not yet put the proposition in front of buyers.', 0], ['Prospects go quiet, and we are not certain why.', 2], ['We understand the general reasons for hesitation.', 4], ['We can state the precise objection, and what we changed in response to it.', 6]] },
  { p: 1, sec: 2, sub: 'Learning Cadence', q: 'When did customer evidence last change a decision the team had already made?', h: '',
    o: [['It has not.', 0], ['More than three months ago.', 2], ['Within the last month.', 4], ['Continuously — it is how decisions are made here.', 6]] },
  { p: 2, sec: 3, sub: 'Product Maturity', q: 'Which statement best reflects your current product maturity?', h: '',
    o: [['The core product is still being defined.', 0], ['An MVP exists but has not been released beyond the team.', 3], ['The product is live and used without founder involvement.', 5], ['The product supports consistent delivery at current scale.', 8]] },
  { p: 2, sec: 3, sub: 'Prioritisation Method', q: 'How are product decisions currently made?', h: '',
    o: [['By whatever appears most broken in a given week.', 0], ['By an internal roadmap and founder judgment.', 2], ['By explicit customer requests.', 4], ['By observed customer behaviour and usage data.', 6]] },
  { p: 2, sec: 3, sub: 'Release Discipline', q: 'Which statement best describes your release cadence?', h: '',
    o: [['We have not yet released.', 0], ['Releases are infrequent and driven by internal readiness.', 2], ['We release regularly against a defined cycle.', 4], ['We release continuously and measure the impact of each change.', 6]] },
  { p: 3, sec: 4, sub: 'Commercial Validation', q: 'Which statement best reflects your current level of commercial validation?', h: '',
    o: [['No commercial validation to date.', 0], ['Expressions of interest, but no committed spend.', 3], ['Initial paying customers.', 5], ['Consistent paying customers with repeat purchase behaviour.', 8]] },
  { p: 3, sec: 4, sub: 'Revenue Position', q: 'Which statement best represents your current revenue position?', h: '',
    o: [['Pre-revenue.', 0], ['Initial commercial activity, not yet repeatable.', 2], ['Repeatable revenue generation.', 4], ['Predictable growth supported by measurable acquisition.', 6]] },
  { p: 3, sec: 4, sub: 'Metric Discipline', q: 'Which statement best describes the primary number you manage the business against?', h: '',
    o: [['We do not yet track a primary metric.', 0], ['We track engagement or audience measures.', 2], ['We track a commercial metric and review it periodically.', 4], ['We track a commercial metric, know its thirty-day movement, and know why it moved.', 6]] },
  { p: 4, sec: 5, sub: 'Delivery Capacity', q: 'If customer demand doubled next week, what would happen?', h: '',
    o: [['We would struggle significantly.', 0], ['We would absorb it manually, at some cost to quality.', 3], ['It would require minor operational changes.', 5], ['Current systems would support it without material intervention.', 8]] },
  { p: 4, sec: 5, sub: 'Founder Dependency', q: 'How dependent is day-to-day execution on the founding team?', h: '',
    o: [['Nothing progresses without direct founder involvement.', 0], ['Most execution routes through the founders.', 2], ['Core processes run with periodic founder oversight.', 4], ['The business executes independently of the founders.', 6]] },
  { p: 4, sec: 5, sub: 'Systemisation', q: 'How much repeatable work has been systemised or automated?', h: '',
    o: [['Very little — work is handled as it arises.', 0], ['Some processes are documented but not consistently followed.', 2], ['Core repeatable work is systemised and followed.', 4], ['Repeatable work is systemised and progressively automated.', 6]] },
  { p: 5, sec: 6, sub: 'Diligence Position', q: 'If an investor requested materials today, what could you provide?', h: '',
    o: [['Nothing currently prepared.', 0], ['Materials that would require substantial work before sharing.', 3], ['A current deck we would share with minor reservations.', 5], ['A deck and a populated data room, today.', 8]] },
  { p: 5, sec: 6, sub: 'Corporate Structure', q: 'Which statement best reflects your corporate position?', h: '',
    o: [['Not yet incorporated.', 0], ['Incorporated; supporting documentation incomplete.', 2], ['Incorporated, clean cap table, founder agreements executed.', 4], ['All of the above, plus IP assigned and compliance current.', 6]] },
  { p: 5, sec: 6, sub: 'Founder Alignment', q: 'If an investor examined founder equity, vesting and decision rights today, how would that hold up?', h: '',
    o: [['These have not been formalised.', 0], ['Informally agreed between founders, not documented.', 2], ['Documented, with some areas still unresolved.', 4], ['Fully documented and unambiguous.', 6]] },
  { p: 'g3', sec: 7, eyebrow: 'Resourcing', q: 'What level of monthly investment is realistic for a focused three-month engagement?',
    h: 'There is no wrong answer here. It scopes the conversation, it does not qualify you for it.',
    o: [['Below ₹60,000 per month.', 0], ['₹60,000 to ₹1,00,000 per month.', 1], ['₹1,00,000 to ₹2,00,000 per month.', 2], ['Above ₹2,00,000 per month.', 3]] },
]

export const SEC_LABEL = ['Company context', 'Pillar 1 of 6', 'Pillar 2 of 6', 'Pillar 3 of 6', 'Pillar 4 of 6', 'Pillar 5 of 6', 'Pillar 6 of 6', 'Resourcing']

export const ARCH = {
  Explorer: { name: 'The Explorer', sub: 'Idea-rich, evidence-poor. You have a thesis and no proof of anything yet — including that the problem is real.' },
  Visionary: { name: 'The Visionary', sub: "You can describe this business precisely, which is rarer than you'd think. Nobody outside the building has confirmed it." },
  Builder: { name: 'The Builder', sub: "You are investing in product faster than the market is validating demand. Your execution isn't the problem. Your evidence is." },
  Operator: { name: 'The Operator', sub: 'You are selling faster than the business can deliver. Growth is now the risk, not the goal.' },
  Architect: { name: 'The Architect', sub: 'The business is right and under-levered. You are currently the integration layer between functions, and that is the ceiling.' },
  Scaler: { name: 'The Scaler', sub: 'Nothing here is the constraint except capacity. The decision is which functions to resource properly — and it is fewer than you think.' },
}

export const NECK = {
  clarity: 'The company cannot be described consistently, which means it cannot be sold, hired for, or funded consistently.',
  evidence: 'The business is currently running on internal assumptions. Every downstream decision inherits that risk.',
  product: 'You have demand and clarity, and no usable thing to attach them to.',
  traction: "Nobody has voted with money yet, or the number that matters isn't moving.",
  ops: 'Growth is the risk. The business would struggle under its own success.',
  investment: "Everything real exists; the paperwork doesn't. This is the cheapest constraint on the list and the one most often fixed too early.",
}

export const POINTS = {
  clarity: 'A single written positioning line that survives contact with a buyer',
  evidence: 'Structured conversations with buyers outside your own network',
  product: 'Something a stranger can use without you in the room',
  traction: "Commercial proof — someone paying, or a clear reason they didn't",
  ops: 'Knowing what breaks first if volume doubles',
  investment: 'A data room that exists before anyone asks for it',
}

export const VERDICT = {
  STOP: { band: ['Too early', 'No door'], door: { eye: 'Recommendation', title: 'Come back when something has changed.', price: 'No charge. No call. No follow-up email trying to change your mind.', body: "There isn't enough here yet for anyone — us included — to help you move. Selling you something now would be taking your money for a problem you haven't defined." } },
  B: { band: ['Door B', 'The 90-Day Sprint'], door: { eye: 'Recommended door', title: 'The 90-Day Sprint', price: '₹30,000 · three months · credited against your first Studio month', body: "You don't have an execution problem. You have a direction problem. You are busy, and probably working very hard — but what's between you and progress isn't hands. It's the absence of someone asking, every week, whether you did what you said you would." } },
  A: { band: ['Door A', 'The Studio'], door: { eye: 'Recommended door', title: 'The Studio', price: 'From ₹60,000 / month · three-month minimum', body: "You know what you're building. You're short of hands. The problem isn't clarity — it's fragmentation: a growth freelancer, a dev shop, a CA, and nobody joining the dots. That's a solvable, expensive kind of stuck." } },
  WAIT: { band: ['Not yet', 'Stay close'], door: { eye: 'Recommendation', title: 'Ready. Just not resourced.', price: 'No pitch. The call is still free, and still yours.', body: "You'd score well enough to work with the studio team. But you told us that level of monthly commitment would hurt — and we're not going to sell you the cheaper thing to get around that, because the cheaper thing solves a problem you don't have." } },
}

export const GATE_COPY = {
  COMMITMENT: ['Commitment', 'At under five hours a week, nothing we sell changes the outcome. This is the one answer that overrides everything else on this page.'],
  CAPITAL: ['Capital position', 'Nobody has voted with money yet — no customer revenue, no institutional funding. Building faster only arrives at the wrong place sooner. This overrides your score.'],
  DEMAND: ['Demand', 'Customer Evidence and Commercial Traction are both close to empty. That combination overrides your total, whatever the other pillars say — it is the one pattern that most reliably precedes an expensive mistake.'],
}
