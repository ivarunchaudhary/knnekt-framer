// Homepage copy for knnekt.studio.
//
// SOURCE OF TRUTH: ../konnekt-website-2.html. The copy and the section order
// below are transcribed from that file, at the owner's instruction — it
// replaces the earlier transcription of the published Framer site
// (knnekt.framer.website), which had different copy and a different running
// order. The visual design is unchanged and still follows the Framer site;
// only the words and the sequence come from the HTML.
//
// Section order, matching the HTML exactly:
//   hero -> marquee -> [01] doors -> [02] readiness score -> [03] trust
//   -> [04] pillars -> [05] process -> [06] whyUs -> [07] difference
//   -> [08] proof -> [09] testimonials -> founder -> [10] faq
//   -> [11] insights -> final CTA -> footer
//
// Do not paraphrase or "fix" copy here — the em-dashes, the ₹ figures and the
// "Sample" hedges are all as written.

// Every image is a WebP re-encode of the original Framer asset, sized to
// roughly 2x its render box. The full-resolution originals stay in
// src/assets/img as masters; only these re-encodes are imported.
import case1Img from './assets/img/case-1.webp'
import case2Img from './assets/img/case-2.webp'
import case3Img from './assets/img/case-3.webp'

import fieldGrowthImg from './assets/img/field-growth.webp'
import fieldSystemImg from './assets/img/tqblr7MvHEaJhret4gBPdAFYIE.webp'
import fieldLayerImg from './assets/img/GfKUaI9gga9Ky8ihOhMKbDaeNw.webp'

import pillarGrowthImg from './assets/img/pillar-growth.webp'
import pillarTechImg from './assets/img/pillar-technology.webp'
import pillarAiImg from './assets/img/pillar-ai.webp'
import pillarLegalImg from './assets/img/pillar-legal.webp'

import navAvatarImg from './assets/img/nav-avatar.webp'
import trustPortraitImg from './assets/img/trust-portrait.webp'

// Stand-in founder portraits for the Sprint cohort carousel. Real photographs
// replace these as each founder consents — the card labels say so.
import sprintFounder1Img from './assets/img/1jbgTvUBnF6oHv1ScQy2WmQ5Pc.webp'
import sprintFounder2Img from './assets/img/sprint-founder-2.webp'
import sprintFounder3Img from './assets/img/sprint-founder-3.webp'

import avatar1Img from './assets/img/avatar-1.webp'
import avatar2Img from './assets/img/avatar-2.webp'
import avatar3Img from './assets/img/avatar-3.webp'
import avatar4Img from './assets/img/avatar-4.webp'
import avatar5Img from './assets/img/avatar-5.webp'

// The four mantras, defined once. Used both by the repeating marquee band and
// by the hero's rotating ghost headline so the two cannot drift apart.
const MANTRAS = [
  "WE TELL YOU WHEN YOU'RE NOT READY",
  'WE MOVE SCOPE, NOT PRICE',
  'WE SAY NO MORE THAN YES',
  'ONE PARTNER IN THE MIDDLE',
]

const SCORE_HREF = '/readiness-score'

const content = {
  // Every section keeps the three-part header row the design uses:
  // `[0N]` hard left, `// SUBTITLE` centred, right-aligned `quip`. Sections
  // that then carry a large display headline put it in `headline`.
  nav: {
    wordmark: 'KNNEKT',
    links: [
      { label: 'Two Doors', href: '#doors', num: '01' },
      { label: 'Readiness Score', href: SCORE_HREF, num: '02' },
      { label: 'Work', href: '#proof', num: '03' },
      { label: 'Insights', href: '#insights', num: '04' },
    ],
    avatar: navAvatarImg,
    cta: { label: 'Take the Score', href: SCORE_HREF },
  },

  hero: {
    eyebrowLeft: 'Konnekt Studios',
    eyebrowMid: 'Startup Operating Partner',
    eyebrowRight: 'Delhi NCR — (©2026)',
    // Three display lines in the HTML; the ® rides the last one.
    headlineLines: ['Every startup', 'needs that one', 'friend.'],
    subhead: "The one who tells you what's actually wrong — even when it costs them the sale.",
    body: "Most founders don't need what they think they need. So before we sell you anything, we'll tell you honestly where you are — and sometimes that means telling you that you don't need us yet.",
    ctaPrimary: { label: 'Take the Readiness Score', href: SCORE_HREF },
    ctaSecondary: { label: 'See how we work', href: '#doors' },
    note: 'Free · Five minutes · No call required',
    ghostRotation: MANTRAS,
    // The sample readout that sits beside the hero copy in the HTML
    // (`#heroGraphic`): one worked example of what the score hands back, with
    // Customers deliberately the short column. `pct` is the column height, not
    // a second score — the HTML draws the bars off it directly.
    diagnostic: {
      label: 'Founder Readiness',
      score: 68,
      outOf: '/100',
      flag: 'Sample diagnostic',
      caption: 'One founder, six weeks before their raise. The short column is the whole diagnosis.',
      pillars: [
        { label: 'Clarity', value: 18, pct: 90 },
        { label: 'Product', value: 17, pct: 85 },
        { label: 'Customers', value: 6, pct: 30 },
        { label: 'Traction', value: 14, pct: 70 },
        { label: 'Investor', value: 13, pct: 65 },
      ],
    },
  },

  marquee: MANTRAS,

  // [01] ---------------------------------------------------------------
  doors: {
    index: '01',
    subtitle: '// How we work with founders',
    quip: 'Two doors, one call',
    headline: ['Most studios sell you', 'what you ask for.'],
    blurb: "We tell you what you actually need. There are two ways in — and you don't pick. We do, together, on a free call. Because founders are the worst judges of how ready they are, and the cheaper option always looks safer from the outside.",
    // Door B is listed first in the HTML.
    items: [
      {
        door: 'Door B',
        eyebrow: "If you're still figuring it out",
        name: 'The 90-Day Sprint',
        body: "You're at ideation. Or hunting your first customer. Or eight months into an MVP nobody has asked for. You don't need us to build things — you need direction, and someone who won't let you hide.",
        points: [
          '12 weekly one-to-ones. No classes.',
          'Two group sessions a month, with nine founders in exactly your position.',
          'One number: did you do what you said you’d do.',
        ],
        price: '₹30,000 for three months · 10 founders per pod',
      },
      {
        door: 'Door A',
        eyebrow: 'If you already know',
        name: 'The Studio',
        body: "You know what you're building and who wants it. What you don't have is hands — and four vendors who have never spoken to each other is worse than none. We're the one partner in the middle.",
        points: [
          'Growth. Technology. AI. Legal.',
          'One team that actually talks to each other.',
          'A scorecard every week, so you can see the work working.',
        ],
        price: "From ₹60,000/month · three-month minimum · scope flexes, price doesn't",
      },
    ],
    footnote: {
      title: "Not sure which one you're behind?",
      body: 'The Readiness Score scores you out of 100 and tells you straight — including if the answer is "neither, not yet."',
      cta: { label: 'Take the Readiness Score', href: SCORE_HREF },
    },
  },

  // [02] ---------------------------------------------------------------
  // The instrument. The quiz itself lives in src/pages/ReadinessScore.jsx and
  // is embedded here inline, as it is in the HTML; it also stays reachable on
  // its own route at SCORE_HREF.
  score: {
    index: '02',
    subtitle: '// The instrument',
    quip: 'v2.0 · Six pillars, one verdict',
  },

  // [03] ---------------------------------------------------------------
  trust: {
    index: '03',
    subtitle: '// Why founders trust us',
    quip: 'Built by founders',
    items: [
      {
        num: '01',
        title: "We've been there.",
        body: 'The late nights. The wrong hires. The compliance surprise that shows up two years later. The marketing spend that went nowhere. We made every one of those mistakes, which is why we can help you skip them.',
      },
      {
        num: '02',
        title: 'Clear pricing. No mystery invoices.',
        body: "You'll know the number before we start, and it won't move. If the price is wrong for you, we change the scope — never the price. We'd rather do less for you properly than everything badly.",
      },
      {
        num: '03',
        title: 'Your extended team, not another vendor.',
        body: "Growth, technology, AI, legal — one team that understands your business instead of four that understand their invoice. You stop being the integration layer between people who've never met.",
      },
    ],
    portrait: trustPortraitImg,
    avatars: [avatar1Img, avatar2Img, avatar3Img, avatar4Img, avatar5Img],
  },

  // [04] ---------------------------------------------------------------
  pillars: {
    index: '04',
    subtitle: '// Door A · The Studio',
    quip: 'Four pillars',
    headline: 'What we do, and do properly.',
    blurb: "Four pillars. You almost certainly don't need all four yet — and on the diagnostic call we'll tell you which ones you actually need, and which one we'd refuse to sell you today.",
    items: [
      {
        num: '01',
        name: 'Growth',
        img: pillarGrowthImg,
        body: "Positioning, funnel, and demand that compounds — built for where you're headed, not a spike you can't repeat.",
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
        body: "Not a service line — it's how the other three get done faster. We won't sell it before you have process to automate.",
        tags: ['Process Automation', 'AI Ops Layer', 'Support & Underwriting', 'Faster Delivery', 'Underwriting Assist'],
      },
      {
        num: '04',
        name: 'Legal',
        img: pillarLegalImg,
        body: 'The cap table, the incorporation, the diligence surprises — handled before they cost you a round.',
        tags: ['Cap Table', 'Incorporation', 'Diligence Readiness', 'Compliance', 'Round-Ready'],
      },
    ],
  },

  // [05] ---------------------------------------------------------------
  process: {
    index: '05',
    subtitle: '// How it actually goes',
    quip: 'Four steps',
    headline: 'Four steps.',
    steps: [
      {
        num: 'Step 01',
        title: 'Score yourself',
        body: "Five minutes. Free. You'll know exactly where you stand before you ever speak to us.",
      },
      {
        num: 'Step 02',
        title: 'The honest call',
        body: "Forty-five minutes. We don't pitch. We ask questions for half an hour, then tell you what's actually in your way — even if the answer is that you don't need us.",
      },
      {
        num: 'Step 03',
        title: 'Your door',
        body: "Sprint or Studio. We decide together, and we've been wrong-footed enough times to know the cheaper answer isn't always the right one.",
      },
      {
        num: 'Step 04',
        title: 'Where it goes',
        body: 'Sprint founders who get ready move up to the Studio — and the ₹30,000 comes off the first month. Nobody stays in the Sprint forever. We won’t let you.',
      },
    ],
  },

  // [06] ---------------------------------------------------------------
  whyUs: {
    index: '06',
    subtitle: '// Why startups work with us',
    quip: 'No expensive mistakes',
    headline: 'We help founders avoid expensive mistakes.',
    items: [
      {
        num: '01',
        title: 'We say no more than we say yes.',
        body: "Roughly one in ten founders who take our score are told to come back in six months. We'd rather tell you now than take your money and tell you in twelve weeks.",
      },
      {
        num: '02',
        title: 'We think like founders.',
        body: "Every recommendation is made against your growth, your runway, and where you'll be in two years. Not against our invoice.",
      },
      {
        num: '03',
        title: 'We build for scale.',
        body: "Everything we ship is designed for where you're headed, not just where you are today.",
      },
      {
        num: '04',
        title: 'We bring the specialists together.',
        body: 'Growth, technology, AI and legal work best in the same room. Most founders are paying four people to never meet.',
      },
      {
        num: '05',
        title: 'We flex with you.',
        body: 'Your priorities will shift. Your runway will change. We move scope, not price.',
      },
    ],
  },

  // [07] ---------------------------------------------------------------
  difference: {
    index: '07',
    subtitle: '// The difference',
    quip: 'Others vs. Konnekt',
    headline: "The difference is what we won't do.",
    blurb: "Anyone can list the same services. The right-hand column is the one that costs us sales — and it's the whole reason founders trust the rest.",
    headers: { other: 'Other agencies', knnekt: 'Konnekt' },
    rows: [
      { other: 'Sell you whatever you ask for', knnekt: "Tell you when you're not ready" },
      { other: 'Jargon overload', knnekt: 'Straight talk' },
      { other: 'Fluff metrics', knnekt: 'Real revenue' },
      { other: 'Short-term reliability', knnekt: 'Long-term partners' },
      { other: 'Hidden costs', knnekt: "The price doesn't move" },
      { other: 'Limited scope', knnekt: 'Growth, tech, AI, legal — one team' },
      { other: 'Just another client', knnekt: 'We only take startups we believe we can help' },
    ],
  },

  // [08] ---------------------------------------------------------------
  proof: {
    index: '08',
    subtitle: '// The proof',
    quip: 'What we did, and what we refused to do',
    headline: ["What we've done.", 'And what we refused.'],
    blurb: "Every case shows the same five pillars you just scored yourself on — before, and after. Each one also names the thing we told them not to buy. That's the part most studios leave out, and the part that tells you whether the diagnosis was real.",
    studio: {
      label: 'Door A · Studio work',
      note: 'Representative sample engagements — click any tile to open the full case. Real client names, assets and scorecards go live as founders consent.',
      // Chrome for the full-case overlay the tiles open.
      modeLabel: 'Projects',
      // Every case carries the same shape as the HTML's `CASES`: the pillars
      // scored at intake vs today, the twelve weekly commitments, and — the
      // line that cannot be dropped — what we refused to sell them.
      cases: [
        {
          num: '01',
          name: 'KLYPP',
          // Swapped with QOLORR's: case-1.webp carries Qolorr's Diwali invite
          // and case-2.webp carries the klypp product UI, so the tiles were
          // showing each other's client. Harmless while the artwork was
          // decorative; not once the tile opens a case that names the client.
          img: case2Img,
          sector: 'AI · Equity-firm SaaS',
          site: 'klypp.ai',
          flag: 'sample',
          services: ['Growth', 'Technology', 'AI'],
          off: ['Legal'],
          tagline: 'Platform built, two pilots live — now sharpening the story before the raise.',
          quote: "The platform was never the question. Konnekt made us answer who it's really for.",
          refused: 'They wanted a paid-acquisition push at pilot stage. We refused — spending to grow before positioning is proven just buys the wrong customers faster.',
          timeline: [
            { week: 'Wk 1–3', body: 'Diagnosis: positioning, not product.' },
            { week: 'Wk 4–8', body: 'AI data pipeline & client-management build hardened.' },
            { week: 'Wk 6–12', body: 'Two equity-firm pilots onboarded.' },
            { week: 'Mo 4', body: 'Positioning & GTM narrative rebuilt.' },
          ],
          assets: [
            'AI data & client-management platform',
            'Two pilot deployments',
            'Positioning & messaging system',
            'Diligence-ready metrics deck',
          ],
          results: [
            { value: '2 pilots', label: 'Live w/ equity firms' },
            { value: 'Ready', label: 'Platform shipped' },
            { value: '+27', label: 'Readiness pts' },
          ],
          intake: 61,
          today: 74,
          commits: [1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1],
          creatives: [
            { name: 'Client-management console', kind: 'dash' },
            { name: 'Repositioned landing page', kind: 'web' },
            { name: 'Data-enrichment pipeline', kind: 'ai' },
            { name: 'Diligence-ready deck', kind: 'deck' },
          ],
        },
        {
          num: '02',
          name: 'QOLORR',
          img: case1Img,
          sector: 'Luxury commerce',
          site: 'qolorr.com',
          flag: 'sample',
          services: ['Growth', 'Technology', 'Legal'],
          off: ['AI'],
          tagline: 'Eighteen months, a dozen agencies, nothing shipped. We brought it under one roof.',
          quote: 'A year and a half with a dozen agencies and nothing worked. With Konnekt we got clarity under one roof.',
          refused: "They wanted to launch marketing before the platform and compliance were ready. We refused — a luxury launch you can't fulfil burns the brand.",
          timeline: [
            { week: 'Wk 1–3', body: 'Company registered; compliance readied.' },
            { week: 'Wk 4–9', body: 'Platform development brought in-house.' },
            { week: 'Wk 6–12', body: 'Outreach to couture houses, India & global.' },
            { week: 'Mo 4', body: "India's first live shoppable runway in prep." },
          ],
          assets: [
            'Registered company + compliance pack',
            'Interactive commerce platform',
            'Couture-house partnership pipeline',
            'Live shoppable runway format',
          ],
          results: [
            { value: 'Registered', label: 'Company + compliance' },
            { value: 'Live', label: 'Shoppable runway' },
            { value: 'Global', label: 'Couture houses' },
          ],
          intake: 56,
          today: 78,
          commits: [1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1],
          creatives: [
            { name: 'Interactive storefront', kind: 'web' },
            { name: 'Runway showcase identity', kind: 'brand' },
            { name: 'Couture partnership deck', kind: 'deck' },
            { name: 'Compliance pack', kind: 'legal' },
          ],
        },
        {
          num: '03',
          name: 'KHOJ',
          img: case3Img,
          sector: 'D2C · Archival foods',
          site: 'khoj.co',
          flag: 'sample',
          services: ['Growth', 'Technology'],
          off: ['AI', 'Legal'],
          tagline: "Struggling on a dozen fronts, closing nothing. It wasn't positioning — it was execution.",
          quote: 'We nailed down our branding, marketing, packaging, manufacturing unit — and are growing our own stock.',
          refused: "They wanted a national ad push on day one. We refused until manufacturing and fulfilment could keep up — demand you can't serve is churn you paid for.",
          timeline: [
            { week: 'Wk 1–2', body: 'Diagnosis: execution, not positioning.' },
            { week: 'Wk 3–7', body: 'Branding, packaging & manufacturing unit set up.' },
            { week: 'Wk 8–12', body: 'D2C website & marketing engine live.' },
            { week: 'Mo 4', body: 'Growing own stock, seed to jar.' },
          ],
          assets: [
            'Brand & packaging system',
            'Manufacturing unit setup',
            'D2C website + marketing engine',
            'Sourcing & own-stock pipeline',
          ],
          results: [
            { value: 'Shipped', label: 'Brand & packaging' },
            { value: 'Live', label: 'Manufacturing unit' },
            { value: 'Own stock', label: 'Seed to jar' },
          ],
          intake: 55,
          today: 72,
          commits: [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1],
          creatives: [
            { name: 'Packaging system', kind: 'brand' },
            { name: 'D2C storefront', kind: 'web' },
            { name: 'Launch campaign', kind: 'ad' },
            { name: 'Sourcing tracker', kind: 'dash' },
          ],
        },
        // The copy-me scaffold, carried over from the HTML. No image: the tile
        // falls back to the empty block, which is the honest read for a case
        // that does not exist yet.
        {
          num: '04',
          name: 'New project',
          // The flag renders alongside this, so the sector does not repeat it.
          sector: '__ · __',
          site: 'yourclient.com',
          flag: 'template',
          services: ['Growth', 'Technology'],
          off: ['AI', 'Legal'],
          tagline: 'One line — the story of this engagement in a sentence. Duplicate this object for each new project.',
          quote: 'Founder quote, in their own words. Keep it short.',
          refused: 'They wanted __. We refused — __ . (always keep this line)',
          timeline: [
            { week: 'Wk 1–_', body: '__' },
            { week: 'Wk _–_', body: '__' },
            { week: 'Wk _–_', body: '__' },
            { week: 'Mo _', body: '__' },
          ],
          assets: ['__', '__', '__', '__'],
          results: [
            { value: '__', label: '__' },
            { value: '__', label: '__' },
            { value: '__', label: '__' },
          ],
          intake: 50,
          today: 75,
          commits: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
          creatives: [
            { name: '__', kind: 'web' },
            { name: '__', kind: 'dash' },
            { name: '__', kind: 'ai' },
            { name: '__', kind: 'deck' },
          ],
        },
      ],
    },
    sprint: {
      headline: ['The first', 'cohort.'],
      label: 'Door B · The Sprint',
      note: "The Sprint doesn't measure revenue. It measures whether you did what you said you'd do — twelve weeks, one commitment, one number. Sample results below; real cohort data replaces them as founders consent.",
      // The carousel steps one founder at a time, as the HTML's does.
      navLabel: 'Door B · Sprint founders',
      // Chrome for the overlay a founder's card opens into.
      modeLabel: 'Sprint',
      overlayLabel: 'Door B · Sprint founder',
      openLabel: 'Open full card',
      portraitNote: 'Founder portrait · replace with real photo',
      // The cohort cluster that sits at the top of every founder's card.
      avatars: [avatar1Img, avatar2Img, avatar3Img, avatar4Img, avatar5Img],
      commitsLabel: "This founder's 12 weeks — kept vs missed",
      // Each founder's twelve commitments, 1 = kept, 0 = missed.
      founders: [
        {
          num: '08',
          name: 'I Say Move',
          sector: 'Gen-Z athleisure',
          initials: 'IM',
          flag: 'sample',
          portrait: sprintFounder1Img,
          headline: 'Clarity, then launch.',
          desc: 'Fashion-and-pop athleisure for Gen Z. Twelve weeks of weekly commitments turned a vision into a product shipped and in market.',
          ei: '91%',
          delta: '+26',
          ideaToLive: 'Idea → Live',
          ideaLabel: 'Product shipped · 12 wks',
          readiness: '34 → 71',
          topLeft: { value: '2 mo', label: 'Idea to launch' },
          topRight: { value: 'Live', label: 'In market' },
          quote: 'Konnekt gave me a clear vision to launch. Within two months I shipped my product and gained the traction that helped me understand my customers.',
          role: 'Founder · Athleisure · In market',
          commits: [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1],
        },
        {
          num: '09',
          name: 'Dr. Panshul',
          sector: 'Add sector · sample',
          initials: 'DP',
          flag: 'sample',
          portrait: sprintFounder2Img,
          headline: 'Headline — 2–3 words.',
          desc: "One line on Dr. Panshul's venture and what the Sprint changed. Fill from the intake form.",
          ei: '90%',
          delta: '+24',
          ideaToLive: '__ → __',
          ideaLabel: '__ · 12 wks',
          readiness: '38 → 70',
          topLeft: { value: '__', label: '__' },
          topRight: { value: '__', label: '__' },
          quote: 'Founder testimonial — fill from the intake form (needs consent to publish the name).',
          role: 'Founder · __ · __',
          commits: [1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
        },
        {
          num: '10',
          name: 'Sprint founder',
          sector: 'Add sector · sample',
          initials: '__',
          flag: 'sample',
          portrait: sprintFounder3Img,
          headline: 'Headline — 2–3 words.',
          desc: "One line on this founder's venture and what the Sprint changed. Fill from the intake form.",
          ei: '88%',
          delta: '+22',
          ideaToLive: '__ → __',
          ideaLabel: '__ · 12 wks',
          readiness: '40 → 68',
          topLeft: { value: '__', label: '__' },
          topRight: { value: '__', label: '__' },
          quote: 'Founder testimonial — fill from the intake form.',
          role: 'Founder · __ · __',
          commits: [1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1],
        },
        {
          num: '11',
          name: 'Founder name',
          sector: '__ · template',
          initials: '__',
          flag: 'template',
          portrait: trustPortraitImg,
          headline: '2–3 word punch.',
          desc: 'One line: what they do + what changed in the Sprint. Duplicate this entry for each Sprint founder.',
          ei: '90%',
          delta: '+25',
          ideaToLive: 'Idea → Live',
          ideaLabel: 'Product shipped · 12 wks',
          readiness: '35 → 70',
          topLeft: { value: '__', label: '__' },
          topRight: { value: '__', label: '__' },
          quote: 'Founder testimonial, in their own words.',
          role: 'Founder · __ · __',
          commits: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        },
      ],
      gap: {
        title: 'The first cohort ran without any of this.',
        body: 'No website, no dashboard, no score to click — just a spreadsheet, twelve weekly calls, and one question every Thursday: did you do what you said you’d do? That manual pilot is where the Sprint was proven. The cards above preview how each founder’s real numbers will show as we bring the pilot online — and we’ll publish the weeks that went badly, too.',
        cta: { label: 'Follow the cohort', href: '#insights' },
      },
    },
  },

  // [09] ---------------------------------------------------------------
  testimonials: {
    index: '09',
    subtitle: '// In their words',
    quip: 'Sample — real founder quotes go live on consent',
    headline: ["Founders don't", 'thank us for the deck.'],
    blurb: "They thank us for the thing we said that they didn't want to hear. These are sample placements — we'll swap in verified quotes from the founders who agree to be named.",
    items: [
      {
        quote: "They talked me out of a ₹60,000 retainer and into a ₹30,000 one. I've never had a vendor argue for their smaller product before.",
        initials: 'AN',
        name: 'A. N.',
        flag: '· sample',
        role: 'Founder · AI/SaaS',
      },
      {
        quote: "The weekly scorecard was uncomfortable. Every Thursday I had to look at whether I'd actually done the thing. That discomfort is the product.",
        initials: 'RK',
        name: 'R. K.',
        flag: '· sample',
        role: 'Founder · B2B SaaS',
      },
      {
        quote: 'I came for a fundraise. They told me my repeat rate would kill the round and to fix that first. Six months later the same deck raised.',
        initials: 'SG',
        name: 'S. G.',
        flag: '· sample',
        role: 'Founder · D2C',
      },
    ],
  },

  // The founder's message. No bracketed index on this one in the HTML.
  founder: {
    headline: ['Built by founders.', 'Backing founders.'],
    paragraphs: [
      'This studio was built after years of building companies — navigating the challenges, making the mistakes, and searching for a partner we could actually rely on.',
      'We realised founders spend more time managing vendors than building their companies. So we built the startup partner we wish we’d had.',
    ],
    // The closing paragraph emphasises one word. Split so the component can
    // mark it up without searching the string for it.
    closing: {
      before: "And we built it with one rule we're not willing to break: we will tell you the truth about your business, even when the truth costs us the sale. That's what the word ",
      emphasis: 'friend',
      after: ' is doing in our tagline. It isn’t decoration.',
    },
  },

  // [10] ---------------------------------------------------------------
  faq: {
    index: '10',
    subtitle: '// Got questions?',
    quip: 'Straight answers',
    headline: ['Straight', 'answers.'],
    blurb: 'The same honesty on the page as on the call. If the answer is "not you, not yet," we’ll say that too.',
    // Fills the left rail under the blurb — the accordion is tall enough that
    // the column would otherwise run empty for most of the section.
    aside: {
      label: 'Not answered here?',
      body: "Then it gets answered on the call — 45 minutes, no pitch, and we spend most of it asking rather than selling. The score gets you most of the way there in five.",
      avatars: [avatar1Img, avatar2Img, avatar3Img, avatar4Img, avatar5Img],
      avatarsNote: 'Asked by founders before you',
      cta: { label: 'Take the Readiness Score', href: SCORE_HREF },
    },
    items: [
      {
        q: 'Who do you work with?',
        a: [
          "Two kinds of founder, handled completely differently. If you know what you're building and who wants it — and you have revenue or funding — you're a Studio client, and we execute: growth, technology, AI, legal.",
          "If you're at ideation, hunting your first customer, or eight months into an MVP nobody asked for, you're not a Studio client yet, and we won't pretend otherwise. You'd go into the 90-Day Sprint instead — a completely different product for a completely different problem. The Readiness Score tells you which in five minutes.",
        ],
      },
      {
        q: 'Can I just buy the ₹30,000 Sprint instead of the ₹60,000 Studio?',
        a: [
          "No — and the reason matters more than the answer. The Sprint isn't a cheaper version of the Studio. It's a different product solving a different problem. If you already know what you're building, paying us ₹30,000 to help you find direction you already have would be us taking your money.",
          "If ₹60,000 is genuinely wrong for you right now, tell us on the call. We'll cut the scope, not the price — or give you the plan for free and you come back when you're resourced.",
        ],
      },
      {
        q: "What's the guarantee?",
        a: [
          "There isn't one, and anyone who offers you one is lying. What we'll guarantee is that we show up every week and tell you the truth. We can't guarantee you'll do the work — and in the Sprint, whether you do the work is the entire thing we're measuring.",
        ],
      },
      {
        q: 'What happens after the 90 days?',
        a: [
          "Three outcomes, and there is no fourth. You're ready, and you move up to the Studio — and the full ₹30,000 comes off your first month. Or you've made real progress but you're not there yet, and you do one more Sprint. One. Not two. Or you've learned this isn't the thing, and we shake hands and introduce you to people.",
          "What we won't do is take ₹10,000 a month off you forever so you can feel like you're making progress. We're not interested in that, and neither are you.",
        ],
      },
      {
        q: 'How does the application process work?',
        a: [
          'It starts with the Readiness Score — five minutes, free, no email needed to see your result. Then a 45-minute call. We don’t pitch on it. We ask questions for half an hour and then tell you honestly what we think is in your way. Roughly one in ten founders leave that call being told to come back in six months, and we mean it.',
        ],
      },
      {
        q: 'Do you take equity?',
        a: [
          "Not today. Long term, that's where this goes for a small number of founders. It's earned, not sold.",
        ],
      },
    ],
  },

  // [11] ---------------------------------------------------------------
  insights: {
    index: '11',
    subtitle: '// Journal',
    quip: 'Sample posts',
    headline: 'Insights.',
    cadence: '◆ New post every week',
    // Five posts in the HTML. The three vendored blog images carry the first
    // three; the last two are text-only, which the grid handles.
    posts: [
      {
        tag: 'The Instrument',
        meta: '17 Jul 2026 · Founder note',
        title: 'Why we built a score that tells one in ten founders to go away',
        excerpt: "The Readiness Score isn't a lead magnet with a quiz on the front. It's a filter — and the STOP verdict is the most important thing it does. Here's the logic behind the gates, and why we'd rather lose the sale than take it early.",
        read: 'Read · 6 min',
        href: './insights/why-we-built-a-score',
        img: fieldGrowthImg,
      },
      {
        tag: 'Door B',
        meta: '10 Jul 2026 · Playbook',
        title: 'The Demand gate: how a polished, funded startup scores 54',
        excerpt: 'Deck, cap table, shipped product, money in the bank — and nobody wants it. Why validation beats everything.',
        read: 'Read · 4 min',
        href: './insights/the-demand-gate',
        img: fieldSystemImg,
      },
      {
        tag: 'Studio',
        meta: '03 Jul 2026 · Field note',
        title: 'Four vendors who never met is worse than none',
        excerpt: 'The hidden tax founders pay: being the integration layer between growth, tech, AI and legal.',
        read: 'Read · 5 min',
        href: './insights/four-vendors-who-never-met',
        img: fieldLayerImg,
      },
      {
        tag: 'Metrics',
        meta: '26 Jun 2026 · Playbook',
        title: 'Execution Integrity: the only number the Sprint measures',
        excerpt: "Did you do what you said you'd do? Track that for twelve weeks and most other problems name themselves.",
        read: 'Read · 4 min',
        href: './insights/execution-integrity',
      },
      {
        tag: 'Founder note',
        meta: '19 Jun 2026 · Founder note',
        title: "We move scope, not price. Here's why that rule is non-negotiable",
        excerpt: "Discounting is how agencies quietly agree to do worse work. We'd rather do less, properly.",
        read: 'Read · 3 min',
        href: './insights/we-move-scope-not-price',
      },
    ],
    footnote: 'Placeholder posts showing the layout and cadence. Wire titles/slugs to your CMS; publish one genuinely useful post per week.',
  },

  // Closing CTA -------------------------------------------------------
  finalCta: {
    eyebrow: "We don't work with everyone.",
    headline: ['Take the', 'score.', 'then', 'the truth.'],
    body: "We're selective about who we partner with, because we care about the outcome more than the invoice. So we won't ask you to fill in a form telling us what you want to buy. Take the score — it'll tell you where you actually are, and if the answer is that you don't need us yet, it'll tell you that too.",
    cta: { label: 'Take the Readiness Score', href: SCORE_HREF },
    note: 'Free · Five minutes · No email required to see your result',
  },

  footer: {
    ctaLabel: 'START HERE',
    email: 'HELLO@KNNEKT.STUDIO',
    wordmark: 'KONNEKT®',
    tagline: 'Every startup needs that one friend.',
    // Two columns in the HTML: Navigate and Studio.
    columns: [
      [
        { label: 'Two Doors', href: '#doors' },
        { label: 'Readiness Score', href: SCORE_HREF },
        { label: 'The Proof', href: '#proof' },
        { label: 'FAQ', href: '#faq' },
      ],
      [
        { label: 'The Studio · Door A', href: '#doors' },
        { label: 'The 90-Day Sprint · Door B', href: '#doors' },
        { label: "Founder's message", href: '#founder' },
        { label: 'Start here', href: SCORE_HREF },
      ],
      [
        { label: 'Konnekt Studios · Delhi NCR', href: '#doors' },
        { label: 'Growth · Technology · AI · Legal', href: '#pillars' },
      ],
    ],
    copyright: '(©2026) KONNEKT® — STARTUP OPERATING PARTNER',
  },
}

export default content
