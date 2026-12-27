import fs from 'node:fs'
import path from 'node:path'
import { PNG } from 'pngjs'

const ROOT = process.cwd()
const SRC_DIR = path.join(ROOT, 'Product pic')
const OUT_PRODUCTS = path.join(ROOT, 'public', 'products')
const OUT_ASSETS = path.join(ROOT, 'public', 'assets')
const UPLOADED_LOGO =
  'C:/Users/grand/.gemini/antigravity/brain/0da2e2c2-3236-4c0f-b25a-3ec3c53fb453/.user_uploaded/media_1798381825945_1440533a.png'

fs.mkdirSync(OUT_PRODUCTS, { recursive: true })
fs.mkdirSync(OUT_ASSETS, { recursive: true })

const FILE_MAP = [
  { src: 'Gt cut academy.png', out: 'gt-cut-academy-red.png' },
  { src: 'Sabrina.png', out: 'sabrina-purple.png' },
  { src: 'Kobe 4.png', out: 'kobe-4-black-gold.png' },
  { src: 'Kobe 5.png', out: 'kobe-5-maroon.png' },
  { src: 'Kobe 9 Wolfgrey.png', out: 'kobe-9-wolfgrey.png' },
  { src: 'Gt cut academy navy blue.png', out: 'gt-cut-academy-navy.png' },
  { src: 'Kobe 4 Chbl.png', out: 'kobe-4-chbl-yellow.png' },
]

function removeWhiteBgFloodFill(png, opts = {}) {
  const { width, height, data } = png
  const hardWhite = opts.hardWhite ?? 242
  const softWhite = opts.softWhite ?? 218
  const maxSat = opts.maxSat ?? 24
  const trimPad = opts.trimPad ?? 24

  const isBgCandidate = (idx) => {
    const r = data[idx]
    const g = data[idx + 1]
    const b = data[idx + 2]
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    const sat = max - min
    return min >= softWhite && sat <= maxSat
  }

  const visited = new Uint8Array(width * height)
  const queue = new Int32Array(width * height)
  let head = 0
  let tail = 0

  const enqueue = (x, y) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return
    const p = y * width + x
    if (visited[p]) return
    const idx = p * 4
    if (data[idx + 3] === 0 || isBgCandidate(idx)) {
      visited[p] = 1
      queue[tail++] = p
    }
  }

  // Seed all 4 borders
  for (let x = 0; x < width; x++) {
    enqueue(x, 0)
    enqueue(x, height - 1)
  }
  for (let y = 0; y < height; y++) {
    enqueue(0, y)
    enqueue(width - 1, y)
  }

  // Flood fill background
  while (head < tail) {
    const p = queue[head++]
    const x = p % width
    const y = (p - x) / width
    const idx = p * 4
    const r = data[idx]
    const g = data[idx + 1]
    const b = data[idx + 2]
    const min = Math.min(r, g, b)

    if (min >= hardWhite) {
      data[idx + 3] = 0
    } else {
      // Smooth anti-aliased edge for near-white pixels
      const t = Math.max(0, Math.min(1, (hardWhite - min) / (hardWhite - softWhite)))
      data[idx + 3] = Math.round(data[idx + 3] * t * 0.4)
    }

    enqueue(x + 1, y)
    enqueue(x - 1, y)
    enqueue(x, y + 1)
    enqueue(x, y - 1)
  }

  // Second pass: soften any remaining pure-white halo pixel touching transparency
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const p = y * width + x
      const idx = p * 4
      if (data[idx + 3] === 0) continue
      const touchesZero =
        data[((y - 1) * width + x) * 4 + 3] === 0 ||
        data[((y + 1) * width + x) * 4 + 3] === 0 ||
        data[(y * width + (x - 1)) * 4 + 3] === 0 ||
        data[(y * width + (x + 1)) * 4 + 3] === 0
      if (touchesZero) {
        const min = Math.min(data[idx], data[idx + 1], data[idx + 2])
        const sat = Math.max(data[idx], data[idx + 1], data[idx + 2]) - min
        if (min >= 200 && sat <= 28) {
          const factor = Math.max(0, Math.min(1, (240 - min) / 40))
          data[idx + 3] = Math.round(data[idx + 3] * factor)
        }
      }
    }
  }

  // Remove subtle studio contact shadow strictly underneath? Keep light trimming only.
  let minX = width
  let minY = height
  let maxX = 0
  let maxY = 0
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = data[(y * width + x) * 4 + 3]
      if (a > 24) {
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

function makeCircularLogo(srcPath, destPath) {
  const buf = fs.readFileSync(srcPath)
  const png = PNG.sync.read(buf)
  const { width, height, data } = png
  const cx = width / 2
  const cy = height / 2
  const radius = Math.min(width, height) / 2 - 2

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x - cx
      const dy = y - cy
      const dist = Math.hypot(dx, dy)
      const idx = (y * width + x) * 4
      if (dist > radius + 1.5) {
        data[idx + 3] = 0
      } else if (dist > radius - 1.5) {
        const alpha = Math.max(0, Math.min(1, (radius + 1.5 - dist) / 3))
        data[idx + 3] = Math.round(data[idx + 3] * alpha)
      }
    }
  }
  fs.writeFileSync(destPath, PNG.sync.write(png))
  console.log('Logo processed:', destPath)
}

for (const item of FILE_MAP) {
  const inPath = path.join(SRC_DIR, item.src)
  const outPath = path.join(OUT_PRODUCTS, item.out)
  if (!fs.existsSync(inPath)) {
    console.warn('Missing:', inPath)
    continue
  }
  const png = PNG.sync.read(fs.readFileSync(inPath))
  const trimmed = removeWhiteBgFloodFill(png, {
    hardWhite: 242,
    softWhite: 214,
    maxSat: 24,
    trimPad: 28,
  })
  fs.writeFileSync(outPath, PNG.sync.write(trimmed))
  console.log(`Processed ${item.src} -> ${item.out} (${trimmed.width}x${trimmed.height})`)
}

if (fs.existsSync(UPLOADED_LOGO)) {
  makeCircularLogo(UPLOADED_LOGO, path.join(OUT_ASSETS, 'logo.png'))
} else {
  console.warn('Uploaded logo not found at', UPLOADED_LOGO)
}
