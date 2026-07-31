// Homepage copy for knnekt.studio, transcribed verbatim from the live Framer
// site (https://knnekt.framer.website) via scripts/extract-content.mjs.
// See scripts/extracted.json for the raw provenance dump this was authored from.
//
// Do not paraphrase or "fix" copy here — including non-sequential section
// indices ([07] genuinely follows [08] on the live site) and the ® in the
// wordmark. Edit copy only in this file.

// Every image below is a WebP re-encode of the original Framer asset, sized to
// roughly 2x its measured render box on the live site rather than shipping the
// masters (one of which is a 4.15MB PNG behind a 668px tile). The
// full-resolution originals stay in src/assets/img as the masters; only these
// re-encodes are imported, so only they end up in the build.

// Proof case tiles, ~678px wide on the live site.
import case1Img from './assets/img/case-1.webp'
import case2Img from './assets/img/case-2.webp'
import case3Img from './assets/img/case-3.webp'

// Field post thumbnails. The live site renders these three at y8478 in the
// "From the field" grid — the earlier build had two of them wired into the
// Proof tiles instead, which is why those tiles showed the wrong artwork.
import fieldGrowthImg from './assets/img/field-growth.webp'
import fieldSystemImg from './assets/img/tqblr7MvHEaJhret4gBPdAFYIE.webp'
import fieldLayerImg from './assets/img/GfKUaI9gga9Ky8ihOhMKbDaeNw.webp'

// Pillar card thumbnails — 92x130 each on the live site, so these are
// re-encoded at 260px wide rather than shipping the 1701x2391 masters.
import pillarGrowthImg from './assets/img/pillar-growth.webp'
import pillarTechImg from './assets/img/pillar-technology.webp'
import pillarAiImg from './assets/img/pillar-ai.webp'
import pillarLegalImg from './assets/img/pillar-legal.webp'

import navAvatarImg from './assets/img/nav-avatar.webp'
import trustPortraitImg from './assets/img/trust-portrait.webp'
import avatar1Img from './assets/img/avatar-1.webp'
import avatar2Img from './assets/img/avatar-2.webp'
import avatar3Img from './assets/img/avatar-3.webp'
import avatar4Img from './assets/img/avatar-4.webp'
import avatar5Img from './assets/img/avatar-5.webp'

// The four mantra strings, defined once. Used both by the repeating marquee
// band and by the hero's rotating "ghost" headline so the two can never
// drift apart — see `marquee` and `hero.ghostRotation` below.
const MANTRAS = [
  "WE TELL YOU WHEN YOU'RE NOT READY",
  'WE MOVE SCOPE, NOT PRICE',
  'WE SAY NO MORE THAN YES',
  'ONE PARTNER IN THE MIDDLE',
]

const content = {
  // Every section on the live site opens with the same three-column header
  // row, all three parts at 14px Geist Mono in ink: `[0N]` hard left,
  // `// SUBTITLE` centred, and a right-aligned `quip`. Some sections then
  // carry a separate large display `headline` below that row (94px on the
  // live site, 62px for Metrics); others have no headline at all and the
  // quip is the only heading text. Keep `subtitle`/`quip`/`headline`
  // distinct — collapsing them is what made the first build diverge.
  nav: {
    wordmark: 'KNNEKT',
    links: [
      { label: 'Home', href: './', num: '01' },
      { label: 'Blog', href: './blog', num: '03' },
      { label: 'Contact', href: './contact', num: '04' },
    ],
    // 42x42 round avatar sitting immediately left of the Book a Call pill.
    avatar: navAvatarImg,
    cta: { label: 'Book a Call', href: 'https://cal.com/knnekt-studio-c2igyl/30min' },
  },

  hero: {
    eyebrowLeft: 'Knnekt Studios · Delhi NCR',
    eyebrowRight: 'Startup Operating Partner (©2026)',
    headline: 'EVERY STARTUP NEEDS THAT ONE FRIEND.®',
    // The ghost headline is not a static string — it cycles through all four
    // mantras on a slow timer (confirmed: multiple distinct values observed
    // at the same element within one session). Do not reintroduce a static
    // `ghost` string; consumers should render/rotate through this array.
    ghostRotation: MANTRAS,
    body: "Most founders don't need what they think they need. So before we sell you anything, we'll tell you honestly where you are and sometimes that means telling you that you don't need us yet.",
    disciplines: [
      { num: '01', label: 'Growth' },
      { num: '02', label: 'Technology' },
      { num: '03', label: 'AI' },
      { num: '04', label: 'Legal' },
    ],
  },

  // A repeating marquee band (no bracketed index or heading of its own —
  // it is not a discrete DOM "section") that scrolls between several
  // sections on the live site. Same four mantra strings as hero.ghostRotation.
  marquee: MANTRAS,

  metrics: {
    index: '01',
    subtitle: '// HOW WE WORK WITH FOUNDERS',
    // Right-aligned quip in the header row — NOT the big heading.
    quip: 'TWO DOORS, ONE CALL',
    // The actual display headline, set at 62px beside the 9.8 rating.
    headline: 'Most studios sell you what you ask for.',
    rating: '9.8',
    ratingSuffix: '/10.0',
    stats: [
      { value: '320', suffix: '%', label: 'AVERAGE INCREASE IN CONVERSION' },
      { value: '42', suffix: '%', label: 'REDUCTION IN DEVELOPMENT TIME' },
      { value: '87', suffix: '%', label: 'CLIENT REVENUE GENERATED' },
    ],
  },

  proof: {
    index: '02',
    subtitle: '// THE PROOF',
    quip: 'WHAT WE DID, AND WHAT WE REFUSED TO DO',
    // Two-line display headline, rendered as separate lines on the live site.
    headline: ["WHAT WE'VE DONE.", 'AND WHAT WE REFUSED.'],
    // Mono label sitting above the blurb.
    expectLabel: '// WHAT TO EXPECT',
    blurb: 'Every case shows the same five pillars you just scored yourself on before and after. Each also names the thing we told them not to buy.',
    cases: [
      { num: '01', name: 'KLYPP', href: './klypp', img: case1Img },
      { num: '02', name: 'QOLORR', href: './qolorr', img: case2Img },
      { num: '03', name: 'KHOJ', href: './khoj', img: case3Img },
    ],
  },

  pillars: {
    index: '03',
    subtitle: '// DOOR A: THE STUDIO',
    quip: 'FOUR PILLARS',
    headline: 'WHAT WE DO AND DO PROPERLY.',
    items: [
      {
        num: '01',
        name: 'Growth',
        img: pillarGrowthImg,
        body: "Positioning, funnel, and demand that compounds, built for where you're headed, not a spike you can't repeat.",
        tags: ['Positioning', 'Funnel Design', 'Demand Generation', 'Compounding Growth', 'Retention'],
      },
      {
        num: '02',
        name: 'Technology',
        img: pillarTechImg,
        body: 'Product built properly, an ops stack you can measure week to week, and no rebuild in six months.',
        tags: ['Product Build', 'Ops Stack', 'Weekly Metrics', 'No Rebuilds', 'Scalable Systems'],
      },
      {
        num: '03',
        name: 'AI',
        img: pillarAiImg,
        body: "Not a service line, it's how the other three get done faster. We won't sell it before you have process to automate.",
        tags: ['Process Automation', 'AI Ops Layer', 'Support & Underwriting', 'Faster Delivery', 'Underwriting Assist'],
      },
      {
        num: '04',
        name: 'Legal',
        img: pillarLegalImg,
        body: 'The cap table, the incorporation, the diligence surprises handled before they cost you a round.',
        tags: ['Cap Table', 'Incorporation', 'Diligence Readiness', 'Compliance', 'Round-Ready'],
      },
    ],
  },

  // The only section with no `// SUBTITLE` and no quip — the live header row
  // here is just the bracketed index above the display headline.
  difference: {
    index: '04',
    headline: "THE DIFFERENCE IS WHAT WE WON'T DO",
    // Column headers, transcribed exactly as they appear — note "KONNEKT"
    // here has the O, unlike the "KNNEKT" wordmark used in nav/hero. Do not
    // normalise the two to match each other.
    headers: { other: 'OTHER AGENCIES', knnekt: 'KONNEKT' },
    rows: [
      { other: 'SELL YOU WHATEVER YOU ASK FOR', knnekt: "TELL YOU WHEN YOU'RE NOT READY" },
      { other: 'JARGON OVERLOAD', knnekt: 'STRAIGHT TALK' },
      { other: 'FLUFF METRICS', knnekt: 'REAL REVENUE' },
      { other: 'SHORT-TERM RELIABILITY', knnekt: 'LONG-TERM PARTNERS' },
      { other: 'HIDDEN COSTS', knnekt: "THE PRICE DOESN'T MOVE" },
      { other: 'LIMITED SCOPE', knnekt: 'GROWTH, TECH, AI, LEGAL — ONE TEAM' },
      { other: 'JUST ANOTHER CLIENT', knnekt: 'WE ONLY TAKE STARTUPS WE BELIEVE WE CAN HELP' },
    ],
  },

  // The live band is exactly these two strings — no bracketed index row, and
  // no CTA button. A `cta` key used to live here with a stand-in href; the
  // owner confirmed the band should match the live page, so it is gone. If
  // the Readiness Score ever needs a homepage entry point, that is a
  // deliberate addition to make, not a gap to quietly fill.
  scoreCta: {
    headline: 'STILL UNSURE? TAKE THE READINESS SCORE.',
    // The deliberate entry point the note above anticipated: the Readiness
    // Score now lives on this site at /readiness-score, so the band's own
    // heading links to it. Still no button — the live band has none.
    href: '/readiness-score',
    body: "Eighteen questions, five minutes. A score out of 100, a breakdown across five pillars, and an honest answer about which kind of help you need including, sometimes, that you don't need us yet.",
  },

  process: {
    index: '05',
    subtitle: '// HOW WE WORK',
    quip: 'NO SCOPE CREEP, NO SURPRISES',
    headline: 'FOUR STEPS.',
    // Three separate line boxes on the live site, not one wrapped paragraph —
    // each sentence occupies its own 26.4px line at x1023.
    introLines: [
      "We don't start with a proposal.",
      'We start with the Readiness Score.',
      'Then we move at the pace the work needs.',
    ],
    steps: [
      { num: 'STEP 1', title: 'Take the Score', body: '18 honest questions. We tell you where you actually stand before anything else happens.' },
      { num: 'STEP 2', title: 'Pick a Door', body: "Sprint or Studio, whichever the score says you need, not whichever we'd rather sell." },
      { num: 'STEP 3', title: 'We Get to Work', body: 'Same team every week. Scope moves before price does, never the other way around.' },
      { num: 'STEP 4', title: 'Honest Handoff', body: 'Clear documentation, clear ownership, and a straight answer about what happens next.' },
    ],
  },

  trust: {
    index: '06',
    subtitle: '// WHY FOUNDERS TRUST US',
    quip: 'NO SPIN',
    headline: 'WHY FOUNDERS TRUST US',
    // Two separate line boxes on the live site at x893, not a wrapped sentence.
    bodyLines: [
      'Not because we say so.',
      'Because we tell you the truth before you pay us anything.',
    ],
    statement: 'WE SAY NO MORE THAN YES.',
    statementBody: "We turn away founders who aren't ready yet. Check the Readiness Score and see for yourself.",
    // 453x700 portrait in the left column, and the five 30x30 avatar chips
    // that sit under the statement at y7436.
    portrait: trustPortraitImg,
    avatars: [avatar1Img, avatar2Img, avatar3Img, avatar4Img, avatar5Img],
    stats: [
      { value: '12 weeks', label: 'PRODUCT SHIPPED' },
      { value: '34 → 71', label: 'READINESS SCORE' },
      { value: '+91%', label: 'EXECUTION INTEGRITY' },
      { value: '+26', label: 'READINESS POINTS GAINED' },
    ],
    story: "This studio was built after years of building companies, navigating the challenges, making the mistakes, and searching for a partner we could actually rely on.\n\nWe realised founders spend more time managing vendors than building their companies. So we built the startup partner we wish we'd had.\n\nAnd we built it with one rule we're not willing to break: we will tell you the truth about your business, even when the truth costs us the sale. That's what the word friend is doing in our tagline. It isn't decoration.",
  },

  field: {
    index: '08',
    subtitle: '// NOTES',
    quip: 'READ MORE',
    headline: 'FROM THE FIELD',
    body: 'Short notes on what we are seeing with founders right now. No hype, just what is actually working.',
    posts: [
      { num: '001', title: 'Growth Finds The Truth', tag: 'Growth', href: './blog/growth-finds-the-truth', img: fieldGrowthImg },
      { num: '002', title: 'The System Behind The System', tag: 'Tech', href: './blog/the-system-behind-the-system', img: fieldSystemImg },
      { num: '004', title: 'The Layer Behind The Layer', tag: 'AI', href: './blog/the-layer-behind-the-layer', img: fieldLayerImg },
    ],
  },

  // NOTE: [07] genuinely follows [08] in the source site — this is not a bug.
  // No display headline — the quip is the only heading text, and a blurb
  // sits in the left column beside the accordion.
  faq: {
    index: '07',
    subtitle: '//FAQ',
    quip: 'GOT QUESTIONS?',
    blurb: 'The same honesty on the page as on the call. If the answer is "not you, not yet," we\'ll say that too.',
    items: [
      { q: "What if the Readiness Score says I'm not ready?", a: 'Then we tell you that, and what to fix first. No pitch, no follow-up call.' },
      { q: "What's the difference between the Sprint and the Studio?", a: 'The Sprint is one scoped problem, done in 2–4 weeks. The Studio is an ongoing partner across growth, technology, AI, and legal.' },
      { q: 'Do you work with pre-revenue startups?', a: 'Sometimes. The Readiness Score tells us that, not your pitch deck.' },
      { q: 'Can I switch from Sprint to Studio later?', a: 'Yes. Most founders start with a Sprint and move to the Studio once they see how we work.' },
      { q: 'What happens after I take the Readiness Score?', a: 'You get an honest read on where you stand, and we tell you which door — if any — fits.' },
    ],
  },

  footer: {
    // Small mono label above the email address.
    ctaLabel: 'LETS TALK',
    email: 'HELLO@KNNEKT.STUDIO',
    wordmark: 'KONNEKT STUDIOS®',
    // Three link columns, in live left-to-right order.
    columns: [
      [
        { label: 'Home', href: './' },
        { label: 'Projects', href: './projects' },
        { label: 'Contact', href: './contact' },
      ],
      [
        { label: 'Privacy & Policy', href: './legal/privacy-policy' },
        { label: 'Terms', href: './legal/terms-and-conditions' },
        { label: '404', href: './404' },
      ],
      [
        { label: 'Instagram', href: 'https://Instagram.com' },
        { label: 'Linkedin', href: 'https://Linkedin.com' },
      ],
    ],
    // Transcribed verbatim. The href is what the live site actually ships and
    // points at the Framer template author's profile, not at Briidge — almost
    // certainly leftover template credit. Kept faithful; flag to the owner
    // rather than silently rewriting it.
    createdBy: {
      label: 'CREATED BY :',
      name: 'Briidge.one',
      href: 'https://framer.com/@alireza-sinaei',
    },
    copyright: '©2026 KONNEKT. ALL RIGHTS RESERVED.',
  },
}

export default content
