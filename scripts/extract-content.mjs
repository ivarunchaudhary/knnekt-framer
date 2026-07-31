// Run with: node scripts/extract-content.mjs
// Requires: npx playwright install chromium (once)
import { chromium } from 'playwright'
import { writeFile } from 'node:fs/promises'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('https://knnekt.framer.website', { waitUntil: 'networkidle' })

// Scroll the whole page so every scroll-triggered counter reaches its end value.
await page.evaluate(async () => {
  const step = window.innerHeight / 2
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y)
    await new Promise(r => setTimeout(r, 220))
  }
  window.scrollTo(0, document.body.scrollHeight)
  await new Promise(r => setTimeout(r, 1500))
})

// Expand every FAQ item so its answer text renders into the DOM.
await page.evaluate(async () => {
  const candidates = [...document.querySelectorAll('[role="button"], button, summary, [class*="faq" i] *')]
  const triggers = candidates.filter(el => {
    const t = el.innerText?.trim() ?? ''
    return t.endsWith('?') && t.length < 200
  })
  for (const el of triggers) {
    el.click()
    await new Promise(r => setTimeout(r, 250))
  }
  await new Promise(r => setTimeout(r, 500))
})

const dump = await page.evaluate(() => ({
  text: document.body.innerText,
  links: [...document.querySelectorAll('a[href]')]
    .map(a => ({ text: a.innerText.trim().slice(0, 60), href: a.getAttribute('href') })),
  images: [...document.querySelectorAll('img')]
    .map(i => ({ src: i.currentSrc || i.src, alt: i.alt })),
}))

await writeFile('scripts/extracted.json', JSON.stringify(dump, null, 2))
console.log('wrote scripts/extracted.json')
await browser.close()
