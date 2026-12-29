import fs from 'node:fs'
import path from 'node:path'
import { PNG } from 'pngjs'

const ROOT = process.cwd()
const SRC_DIR = path.join(ROOT, 'Product pic')
const OUT_PRODUCTS = path.join(ROOT, 'public', 'products')

// Clean old product cutouts so only the 7 active products remain
if (fs.existsSync(OUT_PRODUCTS)) {
  for (const f of fs.readdirSync(OUT_PRODUCTS)) {
    fs.unlinkSync(path.join(OUT_PRODUCTS, f))
  }
} else {
  fs.mkdirSync(OUT_PRODUCTS, { recursive: true })
}

const NEW_FILE_MAP = [
  { src: 'Gemini_Generated_Image_3320142bebb52def.png', out: 'redtape-cyan-flow.png' },
  { src: 'Gemini_Generated_Image_0a1a3c0319f88578.png', out: 'adidas-black-gold.png' },
  { src: 'Gemini_Generated_Image_169a1bd7f70112d3.png', out: 'noir-leather-court.png' },
  { src: 'Gemini_Generated_Image_6b3211b8ec66d44b.png', out: 'espresso-suede.png' },
  { src: 'Gemini_Generated_Image_6f3c320de676d1ea.png', out: 'crivit-white-orange.png' },
  { src: 'Gemini_Generated_Image_7b35c7356b401275.png', out: 'reebok-magenta.png' },
  { src: 'Gemini_Generated_Image_d0716be87bf83a16.png', out: 'crivit-navy-orange.png' },
]

function trimTransparentBounds(png, trimPad = 24) {
  const { width, height, data } = png
  let minX = width
  let minY = height
  let maxX = 0
  let maxY = 0

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = data[(y * width + x) * 4 + 3]
      if (a > 16) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }

  if (maxX <= minX || maxY <= minY) return png

  const sx = Math.max(0, minX - trimPad)
  const sy = Math.max(0, minY - trimPad)
  const ex = Math.min(width - 1, maxX + trimPad)
  const ey = Math.min(height - 1, maxY + trimPad)
  const cw = ex - sx + 1
  const ch = ey - sy + 1

  const out = new PNG({ width: cw, height: ch })
  PNG.bitblt(png, out, sx, sy, cw, ch, 0, 0)
  return out
}

for (const item of NEW_FILE_MAP) {
  const inPath = path.join(SRC_DIR, item.src)
  const outPath = path.join(OUT_PRODUCTS, item.out)
  if (!fs.existsSync(inPath)) {
    console.warn('Missing:', inPath)
    continue
  }
  const png = PNG.sync.read(fs.readFileSync(inPath))
  const trimmed = trimTransparentBounds(png, 24)
  fs.writeFileSync(outPath, PNG.sync.write(trimmed))
  console.log(`Trimmed ${item.src} -> ${item.out} (${trimmed.width}x${trimmed.height})`)
}
