// Turns a picture into a tone map: how dark the drawing should be at every spot.
//
//   npm run portrait -- --name=pearl --image=tools/portraits/pearl.jpg --outline=tools/portraits/pearl.json
//
// The outline is a list of [across, down] points, as percentages of the picture.
// Everything outside it is left empty, so the map shows through. Without one, the
// whole picture is used, which suits a portrait on a plain white background.
//
// The same file can hold "strokes": extra lines to draw in ink, as lists of points like the
// outline. Use them for things too thin or pale for hatching, such as glasses and hair.
// "light" is a list of areas to leave as bare paper, such as teeth, and "face" is one
// area to keep place names away from. "stipple" lists ovals to shade with dots, such as
// eyes, nose and lips, each as [across, down, half its width, half its height].
// "shirt" is one area that can be drawn in other inks.
// "hair" lists pairs of guide lines. The hair between each pair flows along both, and its
// shading shows the strands and mostly ignores the light in the room. Pale hair stays pale.
//
// --lighten opens up the mid-tones, and --detail sharpens eyes and mouths.
import { readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const settings = { name: '', image: '', outline: '', lighten: 1.5, detail: 1.6 }
for (const flag of process.argv.slice(2)) {
  const [, key, value] = flag.match(/^--(\w+)=(.+)$/) ?? []
  if (!(key in settings)) {
    console.error(`Did not understand "${flag}". Settings: ${Object.keys(settings).join(', ')}`)
    process.exit(1)
  }
  settings[key] = typeof settings[key] === 'number' ? Number(value) : value
}
if (!/^[a-z0-9-]+$/.test(settings.name) || !settings.image) {
  console.error('Usage: npm run portrait -- --name=my-portrait --image=photo.jpg [--outline=outline.json] [--lighten=1.5] [--detail=1.6]')
  process.exit(1)
}
const { lighten, detail } = settings
if (!(lighten > 0 && detail >= 0)) {
  console.error('lighten must be above 0, and detail 0 or more')
  process.exit(1)
}
const { outline = [], strokes = [], light = [], face = [], stipple = [], hair = [], shirt = [], credit = '' } = settings.outline ? JSON.parse(readFileSync(settings.outline, 'utf8')) : {}

const WIDTH = 360
const { data, info } = await sharp(settings.image).rotate().resize(WIDTH).flatten({ background: '#ffffff' })
  .greyscale().blur(0.7).raw().toBuffer({ resolveWithObject: true })
const { width, height, channels } = info
const grey = Float32Array.from({ length: width * height }, (_, i) => data[i * channels] / 255)

const greyBuffer = Buffer.from(grey.map((n) => n * 255))
const soft = await sharp(greyBuffer, { raw: { width, height, channels: 1 } }).blur(9).greyscale().raw().toBuffer()

// A picture of some areas in white on black, as numbers from 0 to 1
const maskOf = async (areas, border) => {
  const shapes = areas.map((area) => `<polygon points="${area.map(([x, y]) => `${(x / 100) * width},${(y / 100) * height}`).join(' ')}"/>`)
  const mask = await sharp(Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#000"/><g fill="#fff" stroke="#000" stroke-width="${border}">${shapes.join('')}</g></svg>`
  )).greyscale().raw().toBuffer()
  return Float32Array.from(mask, (n) => n / 255)
}
const inside = outline.length ? await maskOf([outline], 5) : new Float32Array(width * height).fill(1)
const bare = await maskOf(light, 0)

// Stretch the tones inside the outline to use the full range, and sharpen the
// features by comparing each spot with its surroundings
const used = [...grey].filter((_, i) => inside[i] > 0.5).sort((a, b) => a - b)
const black = used[Math.floor(used.length * 0.03)]
const white = used[Math.floor(used.length * 0.97)]
const hairMask = await maskOf(hair.map(([from, to]) => [...from, ...[...to].reverse()]), 0)
const hairTones = [...grey].filter((_, i) => hairMask[i] > 0.5).sort((a, b) => a - b)
const hairMiddle = hairTones[Math.floor(hairTones.length / 2)]

const tones = Uint8Array.from(grey, (n, i) => {
  if (inside[i] < 0.5 || bare[i] > 0.5) return 0
  const local = (n - soft[i] / 255) * detail
  if (hairMask[i] > 0.5) {
    const around = soft[i] / 255
    const dark = 0.19 + (around - n) * 4.5 + (hairMiddle - around) * 0.4
    return Math.round(Math.min(0.62, Math.max(0, dark)) * 255)
  }
  const light = Math.min(1, Math.max(0, (n - black) / (white - black) + local * 0.8))
  return Math.round((1 - light ** (0.62 / lighten)) * 255)
})

const file = new URL(`../src/assets/portraits/${settings.name}.js`, import.meta.url)
writeFileSync(file, `// Made by tools/portrait.js. ${credit}\nexport default ${JSON.stringify({
  name: settings.name,
  credit,
  width,
  height,
  outline: outline.map(([x, y]) => [x / 100, y / 100]),
  ...(strokes.length && { strokes: strokes.map((stroke) => stroke.map(([x, y]) => [x / 100, y / 100].map((n) => Math.round(n * 1e4) / 1e4))) }),
  ...(face.length && { face: face.map(([x, y]) => [x / 100, y / 100]) }),
  ...(light.length && { light: light.map((area) => area.map(([x, y]) => [x / 100, y / 100])) }),
  ...(stipple.length && { stipple: stipple.map((oval) => oval.map((n) => n / 100)) }),
  ...(shirt.length && { shirt: shirt.map(([x, y]) => [x / 100, y / 100].map((n) => Math.round(n * 1e4) / 1e4)) }),
  ...(hair.length && { hair: hair.map((pair) => pair.map((guide) => guide.map(([x, y]) => [x / 100, y / 100].map((n) => Math.round(n * 1e4) / 1e4)))) }),
  tones: Buffer.from(tones).toString('base64')
})}\n`)
await sharp(Buffer.from(tones.map((n) => 255 - n)), { raw: { width, height, channels: 1 } }).png()
  .toFile(new URL(`../src/assets/portraits/${settings.name}-preview.png`, import.meta.url).pathname.replace(/^\/(\w:)/, '$1'))
console.log(`Saved src/assets/portraits/${settings.name}.js (${width} by ${height}) and a preview picture`)
