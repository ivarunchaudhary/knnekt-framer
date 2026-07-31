import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = join(HERE, '..', 'src', 'assets', 'img')

const SRC = 'https://knnekt.framer.website'

const res = await fetch(SRC)
const html = await res.text()
const urls = [...new Set(
  html.match(/https:\/\/framerusercontent\.com\/images\/[A-Za-z0-9]+\.(?:png|jpe?g|webp|svg|gif)/g) ?? []
)]

await mkdir(OUT, { recursive: true })
for (const url of urls) {
  const name = url.split('/').pop()
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer())
  await writeFile(join(OUT, name), buf)
  console.log(`saved ${name} (${buf.length} bytes)`)
}
console.log(`\n${urls.length} images saved to src/assets/img/`)
