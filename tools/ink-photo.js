// Turn a photo into pen strokes, one stroke at a time.
//
//   node tools/ink-photo.js
//
// It keeps a map of the ink that is still missing: the photo's colour, less every stroke so
// far. Each new stroke starts where a lot is missing, follows the direction of the fur, folds
// or grass there, and uses the ink that brings the drawing closest to the photo. Strokes that
// would not help are thrown away. The photo stays on this computer; only the strokes are saved.
import fs from 'node:fs'
import sharp from 'sharp'

const SHAPES = JSON.parse(fs.readFileSync('tools/portraits/bailey-shapes.json', 'utf8'))
// The full-size photo. All places below are in the pixels of a copy 906 wide, so they are easy to write
const PHOTO = 'bailey/20200322_150202.jpg'
// The small copy. Its softer grass suits the short strokes of the lawn better
const LAWN_PHOTO = 'baileygrass.jpg'
const MASK = 'tools/portraits/bailey-mask.png' // From tools/cut_bailey.py
// The part of the photo to draw, in its pixels, and the size of the drawing in mm
const CROP = { x: -40, y: 120, width: 996 }
const SIZE = { width: 500, height: 430 }
// The page is about 0.75 of this size, so a 0.25 mm pen there is a wider line here
const PAGE = 0.75
const DOTS = 5 // working dots per mm
const [W, H] = [SIZE.width * DOTS, SIZE.height * DOTS]
const SCALE = W / CROP.width

// Two sizes of pen: hair-fine for her coat, and a little wider for the grass and her jacket
const [HAIR, WIDE] = [0.15, 0.25]
export const INKS = [
  ['Light grey', '#bdb8b6', HAIR], ['Light green', '#a9bf4f', WIDE], ['Rose', '#dd968a', HAIR], ['Mist blue', '#93a2c4', HAIR], ['Grass green', '#64912a', WIDE],
  ['Umber', '#80592f', WIDE], ['Fine umber', '#80592f', HAIR], ['Deep green', '#2c5a30', WIDE], ['Plum', '#93226c', WIDE], ['Violet', '#4b2b7c', WIDE],
  ['Black', '#1d1826', WIDE], ['Fine black', '#1d1826', HAIR]
]
const [GREY, LIGHT_GREEN, ROSE, MIST, GRASS_GREEN, UMBER, FINE_UMBER, DEEP_GREEN, PLUM, VIOLET, BLACK, FINE_BLACK] = INKS.keys()
const LAWN = 0; const FUR = 1; const CLOTH = 2; const BARE = 3
// Each material has its own inks, and strokes of its own length in mm. Bare paper has none
const MATERIALS = [
  { inks: [LIGHT_GREEN, GRASS_GREEN, DEEP_GREEN, UMBER, MIST, BLACK], longest: 8.8, shortest: 1.35, strength: 0.96 },
  { inks: [GREY, ROSE, MIST, FINE_UMBER, FINE_BLACK], longest: 9, shortest: 1.5, strength: 1.04 },
  { inks: [], longest: 0, shortest: 0, strength: 1 },
  { inks: [], longest: 0, shortest: 0, strength: 0 }
]

const t0 = Date.now()
let state = 7
const random = () => {
  state = (state + 0x6d2b79f5) | 0
  let t = Math.imul(state ^ (state >>> 15), 1 | state)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const clamp = (n, low = 0, high = 1) => Math.max(low, Math.min(high, n))
const ramp = (n, low, high) => { const t = clamp((n - low) / (high - low)); return t * t * (3 - 2 * t) }

const blurAt = (from, sigma, wide, high) => {
  const reach = Math.ceil(sigma * 2.6)
  const kernel = Array.from({ length: reach * 2 + 1 }, (_, i) => Math.exp(-((i - reach) ** 2) / (2 * sigma * sigma)))
  const total = kernel.reduce((a, b) => a + b)
  const [across, out] = [new Float32Array(wide * high), new Float32Array(wide * high)]
  const line = new Float32Array(wide + reach * 2)
  for (let y = 0; y < high; y += 1) {
    const row = y * wide
    for (let x = 0; x < line.length; x += 1) line[x] = from[row + Math.max(0, Math.min(wide - 1, x - reach))]
    for (let x = 0; x < wide; x += 1) {
      let sum = 0
      for (let k = 0; k < kernel.length; k += 1) sum += line[x + k] * kernel[k]
      across[row + x] = sum / total
    }
  }
  // Whole rows at a time, which is much faster than going down each column
  for (let y = 0; y < high; y += 1) {
    const row = y * wide
    for (let k = -reach; k <= reach; k += 1) {
      const [other, weight] = [Math.max(0, Math.min(high - 1, y + k)) * wide, kernel[k + reach] / total]
      for (let x = 0; x < wide; x += 1) out[row + x] += across[other + x] * weight
    }
  }
  return out
}
// Wide blurs are worked out on a copy a quarter of the size, which looks the same and is much faster
const SMALL = 4
const blur = (from, sigma) => {
  if (sigma < 5) return blurAt(from, sigma, W, H)
  const [w, h] = [Math.ceil(W / SMALL), Math.ceil(H / SMALL)]
  const [sums, counts] = [new Float32Array(w * h), new Float32Array(w * h)]
  for (let y = 0; y < H; y += 1) {
    for (let x = 0; x < W; x += 1) {
      const j = (y >> 2) * w + (x >> 2)
      sums[j] += from[y * W + x]; counts[j] += 1
    }
  }
  const little = blurAt(sums.map((n, i) => n / counts[i]), sigma / SMALL, w, h)
  const out = new Float32Array(W * H)
  for (let y = 0; y < H; y += 1) {
    const v = clamp((y + 0.5) / SMALL - 0.5, 0, h - 1.001)
    const [y0, fy] = [Math.floor(v), v - Math.floor(v)]
    for (let x = 0; x < W; x += 1) {
      const u = clamp((x + 0.5) / SMALL - 0.5, 0, w - 1.001)
      const x0 = Math.floor(u)
      const fx = u - x0
      const j = y0 * w + x0
      out[y * W + x] = (little[j] * (1 - fx) + little[j + 1] * fx) * (1 - fy) + (little[j + w] * (1 - fx) + little[j + w + 1] * fx) * fy
    }
  }
  return out
}

// How far each spot is from the nearest one that is `inside`, in dots
const distanceTo = (inside) => {
  const far = Float32Array.from({ length: W * H }, (_, i) => (inside(i) ? 0 : 1e6))
  const look = (x, y, dx, dy, cost) => {
    if (x + dx < 0 || x + dx >= W || y + dy < 0 || y + dy >= H) return
    far[y * W + x] = Math.min(far[y * W + x], far[(y + dy) * W + x + dx] + cost)
  }
  for (const s of [1, -1]) {
    for (let v = 0; v < H; v += 1) {
      for (let u = 0; u < W; u += 1) {
        const [x, y] = s > 0 ? [u, v] : [W - 1 - u, H - 1 - v]
        look(x, y, -s, 0, 1); look(x, y, 0, -s, 1); look(x, y, -s, -s, 1.414); look(x, y, s, -s, 1.414)
      }
    }
  }
  return far
}

// 1. The photo at drawing size
const cropHeight = Math.round(H / SCALE)
const upright = await sharp(PHOTO).rotate().removeAlpha().raw().toBuffer({ resolveWithObject: true })
const FULL = upright.info.width / SHAPES.width
const raw = { raw: { width: upright.info.width, height: upright.info.height, channels: 3 } }
const px = (n) => Math.round(n * FULL)
// The camera left a small cross on her neck. Fur from next to it covers it
const patchOfFur = await sharp(upright.data, raw).extract({ left: px(233.5), top: px(368), width: px(5), height: px(19) }).png().toBuffer()
const clean = await sharp(upright.data, raw).composite([{ input: patchOfFur, left: px(227.5), top: px(368) }]).removeAlpha().raw().toBuffer()
// The heart is a little wider than the photo, so the lawn is mirrored past its edges
const PAST = 60
const framed = async (source, options) => {
  const wider = await sharp(source, options).extend({ left: px(PAST), right: px(PAST), extendWith: 'mirror' }).raw().toBuffer({ resolveWithObject: true })
  return sharp(wider.data, { raw: { width: wider.info.width, height: wider.info.height, channels: 3 } })
    .extract({ left: px(CROP.x + PAST), top: px(CROP.y), width: px(CROP.width), height: px(cropHeight) })
    .resize(W, H, { fit: 'fill', kernel: 'lanczos3' }).removeAlpha().raw().toBuffer()
}
const data = await framed(clean, raw)
// A stick lay on the lawn beside her ear. Grass from next to it covers it
const small = await sharp(LAWN_PHOTO).rotate().removeAlpha().png().toBuffer()
const grass = await sharp(small).extract({ left: 112, top: 356, width: 24, height: 42 }).png().toBuffer()
const lawn = await sharp(small).composite([{ input: grass, left: 146, top: 356 }]).png().toBuffer()
const wider = await sharp(lawn).extend({ left: PAST, right: PAST, extendWith: 'mirror' }).png().toBuffer()
const lawnData = await sharp(wider).extract({ left: CROP.x + PAST, top: CROP.y, width: CROP.width, height: cropHeight })
  .resize(W, H, { fit: 'fill', kernel: 'lanczos3' }).removeAlpha().raw().toBuffer()
const colour = [0, 1, 2].map((c) => Float32Array.from({ length: W * H }, (_, i) => data[i * 3 + c] / 255))
const brightness = (i) => colour[0][i] * 0.3 + colour[1][i] * 0.59 + colour[2][i] * 0.11

// 2. What each dot is made of
const rounded = (ring) => {
  let points = [...ring, ring[0]]
  for (let k = 0; k < 3; k += 1) {
    points = points.slice(1).flatMap((b, i) => [0.25, 0.75].map((t) => [0, 1].map((n) => points[i][n] + (b[n] - points[i][n]) * t)))
    points.push(points[0])
  }
  return points
}
const paint = async (points) => {
  const path = points.map(([x, y]) => `${((x - CROP.x) * SCALE).toFixed(1)},${((y - CROP.y) * SCALE).toFixed(1)}`).join(' ')
  const { data: mask } = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%"/><polygon points="${path}" fill="#fff"/></svg>`)).greyscale().raw().toBuffer({ resolveWithObject: true })
  return mask
}
const [arm, shadow] = await Promise.all([rounded(SHAPES.arm), SHAPES.shadow].map(paint))
// The masks have two dots for each pixel of the small copy
const cut = await sharp(MASK).removeAlpha().extend({ left: PAST * 2, right: PAST * 2, background: '#000' }).png().toBuffer()
const parts = await sharp(cut).extract({ left: (CROP.x + PAST) * 2, top: CROP.y * 2, width: CROP.width * 2, height: cropHeight * 2 })
  .resize(W, H, { fit: 'fill', kernel: 'cubic' }).raw().toBuffer()
const dog = Uint8Array.from({ length: W * H }, (_, i) => parts[i * 3])
const material = Uint8Array.from({ length: W * H }, (_, i) => (dog[i] < 128 ? LAWN : parts[i * 3 + 1] > 127 ? CLOTH : FUR))
for (let i = 0; i < W * H; i += 1) if (material[i] === LAWN) for (let c = 0; c < 3; c += 1) colour[c][i] = lawnData[i * 3 + c] / 255
// At her edge the photo mixes fur with dark grass, which would draw a line round her. There, the
// colour of the coat just inside is used instead
{
  const fromLawn = distanceTo((i) => material[i] !== FUR)
  const inner = Float32Array.from(material, (m, i) => (m === FUR && fromLawn[i] > 4 ? 1 : 0))
  const share = blur(inner, 3.5)
  for (const channel of colour) {
    const inside = blur(channel.map((n, i) => n * inner[i]), 3.5)
    channel.forEach((n, i) => { if (material[i] === FUR && fromLawn[i] <= 4 && share[i] > 0.02) channel[i] = inside[i] / share[i] })
  }
}
const light = Float32Array.from({ length: W * H }, (_, i) => brightness(i))

const body = blur(Float32Array.from(dog, (n) => n / 255), 9)
const uphill = (x, y, map = body) => {
  const i = Math.round(y) * W + Math.round(x)
  return Math.atan2(map[i + W * 3] - map[i - W * 3], map[i + 3] - map[i - 3])
}
const bend = (x, y, way, long, curl) => {
  const points = []
  for (let far = 0; far <= long; far += 2) {
    const turn = way + curl * (far / long) ** 1.5
    points.push([x, y, turn])
    x += Math.cos(turn) * 2; y += Math.sin(turn) * 2
  }
  return points
}
const within = (x, y, edge = 8) => x > edge && y > edge && x < W - edge && y < H - edge
const at = (x, y) => Math.round(y) * W + Math.round(x)
// Keep a line of paper clear of everything drawn later
const reserve = (part, kinds) => {
  for (const [x, y] of part) for (const [u, v] of [[0, 0], [1, 0], [0, 1]]) if (kinds.includes(material[at(x + u, y + v)])) material[at(x + u, y + v)] = BARE
}
// Which way her coat lies along her edge: back from her nose on her head, and towards her tail on
// her body. A few hairs stick out over the grass there, so no line is needed to show where she ends
const strays = []
const inkedStrays = []
{
  const rim = []
  for (let y = 10; y < H - 10; y += 1) for (let x = 10; x < W - 10; x += 1) if (material[y * W + x] === FUR && [1, -1, W, -W].some((n) => material[y * W + x + n] === LAWN)) rim.push([x, y])
  const crisp = blur(Float32Array.from(dog, (n) => n / 255), 5)
  for (let k = 0; k < rim.length * 0.42; k += 1) {
    const [x, y] = rim[Math.floor(random() * rim.length)]
    const out = uphill(x, y, crisp) + Math.PI
    const flow = x / SCALE + CROP.x < 292 ? Math.atan2(0.5, -1) : Math.atan2(-0.45, 1)
    const along = Math.cos(out + Math.PI / 2 - flow) > 0 ? out + Math.PI / 2 : out - Math.PI / 2
    const way = along + Math.atan2(Math.sin(out - along), Math.cos(out - along)) * (0.16 + random() * 0.3)
    const part = bend(x - Math.cos(out) * 3, y - Math.sin(out) * 3, way, 9 + random() ** 1.5 * 11, (random() - 0.5) * 0.4)
    if (!part.every(([u, v]) => within(u, v) && material[at(u, v)] !== CLOTH)) continue
    if (light[at(x - Math.cos(out) * 5, y - Math.sin(out) * 5)] < 0.45) inkedStrays.push(part)
    else strays.push(part)
  }
}
for (const part of strays) reserve(part, [LAWN])

// 3. The missing ink: how much of each colour of light the paper has to lose
const softLight = blur(light, 14)
const around = blur(light, 24)
const fromShade = distanceTo((i) => shadow[i] > 127)
// The lawn is a heart, like the icon: round at the top, with a shallow dip. These are the curves
// of its right half, from the dip to the point, and `size` is how many mm one unit is
const HEART = { x: 234, y: 199, size: 17.7 }
const CURVES = [
  [[0, -5.91], [1.09, -7.19], [2.76, -8], [4.5, -8]], [[4.5, -8], [7.58, -8], [10, -5.58], [10, -2.5]],
  [[10, -2.5], [10, 1.28], [6.6, 4.36], [1.45, 9.04]], [[1.45, 9.04], [0.97, 9.48], [0.48, 9.91], [0, 10.35]]
]
// How far the edge is from the middle, in each direction from straight up to straight down
const TURNS = 720
const rim = new Float32Array(TURNS + 1)
for (const [a, b, c, d] of CURVES) {
  for (let t = 0; t <= 1; t += 0.0005) {
    const [x, y] = [0, 1].map((n) => (1 - t) ** 3 * a[n] + 3 * (1 - t) ** 2 * t * b[n] + 3 * (1 - t) * t * t * c[n] + t ** 3 * d[n])
    rim[Math.round(Math.atan2(x, -y) / Math.PI * TURNS)] = Math.hypot(x, y) * HEART.size * DOTS
  }
}
// 0 in the middle, 1 at the edge. Every value between is a smaller heart, so the fade keeps the shape
const heartAt = (x, y) => {
  const [dx, dy] = [Math.abs(x - HEART.x * DOTS), y - HEART.y * DOTS]
  return Math.hypot(dx, dy) / rim[Math.round(Math.atan2(dx, -dy) / Math.PI * TURNS)]
}
// The grass is a little deeper right behind her light edges, so white fur shows without an outline
const paleFur = blur(light, 4)
const fromPale = distanceTo((i) => material[i] === FUR && paleFur[i] > 0.6)
const cloud = (sigma, low, high) => blur(Float32Array.from({ length: W * H }, () => random() * 2 - 1), sigma).map((n) => ramp(n * sigma * 3.5, low, high))
// Hairs lie in small locks
const thick = cloud(13, -1.1, 1.1)
// Her face, in the photo's pixels: the place for the finest marks
const face = blur(Float32Array.from(await paint([[196, 312], [225, 314], [240, 303], [262, 302], [280, 318], [280, 334], [270, 352], [246, 354], [215, 350], [198, 334]]), (n) => n / 255), 6)
const ear = blur(Float32Array.from(await paint([[130, 230], [175, 285], [205, 320], [200, 350], [165, 372], [150, 300]]), (n) => n / 255), 6)
const patches = blur(Float32Array.from({ length: W * H }, () => random() * 2 - 1), 60).map((n) => n * 210)
const drift = blur(Float32Array.from({ length: W * H }, () => random() * 2 - 1), 26).map((n) => n * 90)
// Black is kept for the places that should be darkest: in the ear, under the arm, the heart of
// each marking, the folds of the vest, and the ground right under the dog
const soot = new Float32Array(W * H)
const calm = blur(light, 3)
const underDog = blur(Float32Array.from(material, (m) => (m === LAWN ? 0 : 1)), 26)
// The sunlit belly is nearly white in the photo. What detail it has shows when each spot is
// compared with the fur around it, leaving out the grass and the jacket.
const furOnly = Float32Array.from(material, (m) => (m === FUR ? 1 : 0))
const furNear = blur(furOnly, 20)
const furColour = colour.map((channel) => blur(channel.map((n, i) => n * furOnly[i]), 20).map((n, i) => n / Math.max(0.02, furNear[i])))
const smooth = colour.map((channel) => blur(channel, 1.3))
const sunlit = new Float32Array(W * H)
// Solid black is only for the darkest accents inside the dark markings: places darker than the
// dark fur around them, and the few that are nearly black in the photo. The rest stays as strands.
const darkFur = Float32Array.from(material, (m, i) => (m === FUR && calm[i] < 0.4 ? 1 : 0))
const darkNear = blur(darkFur, 9)
const darkLight = blur(light.map((n, i) => n * darkFur[i]), 9).map((n, i) => n / Math.max(0.02, darkNear[i]))
const hair = blur(light, 1.1)
const solid = new Float32Array(W * H)
// Her shadow is not one tone. `open` is how much light reaches each part of it in the photo, from
// the near-black hollows (0) to the parts lit by the sky (1). `blade` is how clearly a blade
// stands out from the grass around it, and `depth` is how dark the gaps between them are
// The lawn was dry and yellow that day. It is drawn greener than it was
const GREENER = [0.8, 1.03, 0.82]
const inShade = Float32Array.from(shadow, (n, i) => (n > 127 && material[i] === LAWN ? 1 : 0))
const strand = blur(light, 1.3)
const shadeNear = blur(inShade, 11)
const shadeMean = blur(strand.map((n, i) => n * inShade[i]), 11).map((n, i) => n / Math.max(0.02, shadeNear[i]))
const shadeSpread = blur(strand.map((n, i) => ((n - shadeMean[i]) * inShade[i]) ** 2), 11).map((n, i) => Math.sqrt(n / Math.max(0.02, shadeNear[i])))
const inShadeOnly = (from, sigma) => {
  const share = blur(inShade, sigma)
  return blur(from.map((n, i) => n * inShade[i]), sigma).map((n, i) => n / Math.max(0.02, share[i]))
}
// The same measure everywhere in the shadow: how far from its usual value, from about -2 to 2
const compared = (from) => {
  let [count, sum, squares] = [0, 0, 0]
  from.forEach((n, i) => { if (inShade[i]) { count += 1; sum += n; squares += n * n } })
  const mean = sum / count
  const spread = Math.sqrt(squares / count - mean * mean)
  return from.map((n) => (n - mean) / spread)
}
const [patch, clump] = [compared(inShadeOnly(light, 16)), compared(inShadeOnly(light, 5))]
const open = patch.map((n, i) => inShade[i] * ramp(n * 0.6 + clump[i] * 0.65 - underDog[i] * 0.4, -1.5, 1.5) * ramp(shadeNear[i], 0.55, 0.95))
const toast = compared(inShadeOnly(colour[0].map((n, i) => (n - colour[2][i]) / (light[i] + 0.12)), 6)).map((n) => ramp(n, 0.1, 1.5))
const blade = strand.map((n, i) => inShade[i] * ramp((n - shadeMean[i]) / (shadeSpread[i] + 0.01) + (open[i] - 0.5) * 0.8, 0.25, 1.35))
const depth = open.map((n, i) => inShade[i] * (1.13 - n * 0.42))
// Blades in the shade reflect a little blue sky, in patches
const sky = blur(Float32Array.from({ length: W * H }, () => random() * 2 - 1), 18).map((n) => ramp(n * 64, 0.1, 1.2))
const BLADE = [[0.47, 0.32, 0.72], [0.45, 0.36, 0.32]]
const DRY = [0.42, 0.46, 0.74]
const GAP = [1.2, 1.14, 1.12]
const kept = new Float32Array(W * H).fill(1)
const missing = colour.map(() => new Float32Array(W * H))
const fine = colour.map((channel) => blur(channel, 2.8))
for (let y = 0; y < H; y += 1) {
  for (let x = 0; x < W; x += 1) {
    const i = y * W + x
    const m = material[i]
    // How much of the lawn is drawn: all of it near the dog, and less and less towards the edges
    let keep = 1
    soot[i] = m === LAWN ? inShade[i] * (1 - blade[i]) * ramp(depth[i], 0.78, 1.02) : m === FUR ? ramp(0.42 - calm[i], 0, 0.14) : ramp(0.2 - calm[i], 0, 0.08)
    if (m === LAWN) {
      // It thins towards the edge of the heart, a little unevenly. Her shadow never fades
      const heart = heartAt(x, y)
      keep = heart > 1 ? 0 : 1 - ramp(heart + (patches[i] + drift[i]) * 0.02, 0.77, 1.01)
      keep = Math.max(keep, 1 - ramp(fromShade[i], 0, 45))
      kept[i] = keep
    }
    if (m === FUR) {
      sunlit[i] = ramp(calm[i], 0.68, 0.82)
      solid[i] = darkFur[i] * Math.max(ramp(darkLight[i] - hair[i], 0.035, 0.075), ramp(0.17 - hair[i], 0, 0.04)) * (1 - ear[i] * 0.4)
    }
    for (let c = 0; c < 3; c += 1) {
      // Sharpen, so single hairs and blades stand out
      const sharp = (colour[c][i] + (colour[c][i] - fine[c][i]) * (m === FUR ? 1.5 : 0.9)) * (m === LAWN ? GREENER[c] : 1)
      let n
      if (m === LAWN) {
        if (inShade[i]) {
          const cool = BLADE[0][c] + (BLADE[1][c] - BLADE[0][c]) * sky[i] * ramp(shadeNear[i], 0.85, 1)
          const lit = cool + (DRY[c] - cool) * toast[i] * 0.8
          n = GAP[c] * depth[i] * (1 - blade[i]) + lit * (1.35 - open[i] * 0.3) * blade[i]
        } else {
          n = (0.76 - sharp - (softLight[i] - 0.5) * 0.25) / 0.72
          n += 0.2 * (1 - ramp(fromPale[i], 6, 40)) * [0.9, 0.7, 1][c]
        }
        n *= 0.35 + keep * 0.65
      } else if (m === FUR) {
        // Markings are grey and brown, but shade on white fur is blue. Darken one and lighten the other
        const warm = colour[0][i] - colour[2][i]
        const marked = ramp(warm, -0.075, 0.03) * ramp(0.86 - light[i], 0.06, 0.3)
        const contrast = clamp((around[i] - light[i]) * 0.75, -0.14, 0.2)
        n = (0.965 - sharp + contrast) / 0.94
        n = n * (0.72 + marked * 0.3) + soot[i] * 0.16
        n += sunlit[i] * (clamp((furColour[c][i] - smooth[c][i]) * 2.4, 0, 0.42) + clamp((0.985 - smooth[c][i]) * 0.55, 0, 0.14) + 0.05 * thick[i])
        n += solid[i] * 0.9
        // Her face, and the leg over her jacket, are nearly white in the photo too
        n += (face[i] * 1.5 + (arm[i] > 127 ? 0.5 : 0)) * clamp((furColour[c][i] - smooth[c][i]) * 1.6, -0.1, 0.5) * ramp(calm[i], 0.45, 0.65)
        if (arm[i] > 127) n += [0.02, 0.13, 0.12][c] * ramp(calm[i], 0.6, 0.72) * (1 - ramp(calm[i], 0.86, 0.95))
      } else n = (0.94 - sharp) / 0.9 + soot[i] * 0.12
      missing[c][i] = clamp(n, m === LAWN ? -0.12 : -0.08, 1 + solid[i] * 0.75 + inShade[i] * 0.2) * MATERIALS[m].strength
    }
  }
}

// 4. The direction things run in, at a fine and a broad scale
const tensor = (sigmaIn, sigmaOut) => {
  const from = blur(light, sigmaIn)
  const [xx, xy, yy] = [0, 1, 2].map(() => new Float32Array(W * H))
  for (let y = 1; y < H - 1; y += 1) {
    for (let x = 1; x < W - 1; x += 1) {
      const i = y * W + x
      const [gx, gy] = [from[i + 1] - from[i - 1], from[i + W] - from[i - W]]
      xx[i] = gx * gx; xy[i] = gx * gy; yy[i] = gy * gy
    }
  }
  return [xx, xy, yy].map((part) => blur(part, sigmaOut))
}
const [near, broad] = [tensor(1.1, 2.6), tensor(5, 16)]
const direction = new Float32Array(W * H)
for (let i = 0; i < W * H; i += 1) {
  // Each scale counts by how clear a direction it has
  let [c2, s2] = [0, 0]
  for (const [[xx, xy, yy], weight] of [[near, material[i] === LAWN ? 1 : 0.55], [broad, material[i] === LAWN ? 0.15 : 0.8]]) {
    const size = xx[i] + yy[i] + 1e-7
    c2 += ((xx[i] - yy[i]) / size) * weight
    s2 += ((2 * xy[i]) / size) * weight
  }
  if (material[i] === FUR) {
    // Hairs gather in small locks that lean a little to one side or the other
    const lean = (thick[i] - 0.5) * 0.3
    const [c, s] = [Math.cos(lean * 2), Math.sin(lean * 2)]
    ;[c2, s2] = [c2 * c - s2 * s, c2 * s + s2 * c]
  }
  direction[i] = Math.atan2(s2, c2) / 2 + Math.PI / 2
}

// 5. Draw. Each line, seen from far enough away to blend with its neighbours
const inkOf = INKS.map(([, hex]) => [1, 3, 5].map((k) => 1 - parseInt(hex.slice(k, k + 2), 16) / 255))
// The ink a line leaves to each side, for each size of pen
const NIBS = INKS.map(([, , width]) => {
  const profile = [-2, -1, 0, 1, 2].map((d) => Math.exp(-(d * d) / (width === HAIR ? 0.75 : 2.2)))
  return { profile, cover: (width / PAGE * DOTS) / profile.reduce((a, b) => a + b) }
})
const strokes = INKS.map(() => [])
const STEP = 2

// Where the lawn fades out, each spot either grows or stays bare, so it thins evenly
const chance = Float32Array.from({ length: Math.ceil(W / 6) * Math.ceil(H / 6) }, random)
const grows = (x, y) => chance[Math.floor(y / 6) * Math.ceil(W / 6) + Math.floor(x / 6)] < kept[y * W + x] ** 1.6 * 1.02

const trace = (x, y, way, longest, tilt = 0) => {
  // Follow the direction both ways from the start, within one material
  const home = material[Math.round(y) * W + Math.round(x)]
  // Blades of grass are stiffer than fur and folds
  const [sharpest, bend] = home !== LAWN ? [0.9, 0.3] : inShade[Math.round(y) * W + Math.round(x)] ? [0.8, 0.16] : [0.7, 0.075]
  const arms = [1, -1].map((sign) => {
    const points = []
    let [px, py, last] = [x, y, way + tilt + (sign < 0 ? Math.PI : 0)]
    for (let far = STEP; far <= longest * DOTS * 0.5; far += STEP) {
      let angle = direction[Math.round(py) * W + Math.round(px)] + tilt
      if (Math.cos(angle - last) < 0) angle += Math.PI
      const turn = Math.atan2(Math.sin(angle - last), Math.cos(angle - last))
      if (Math.abs(turn) > sharpest) break
      last += clamp(turn, -bend, bend)
      px += Math.cos(last) * STEP; py += Math.sin(last) * STEP
      if (px < 3 || py < 3 || px > W - 4 || py > H - 4 || material[Math.round(py) * W + Math.round(px)] !== home) break
      points.push([px, py, last + (sign < 0 ? Math.PI : 0)])
    }
    return points
  })
  return [...arms[1].reverse(), [x, y, way + tilt], ...arms[0]]
}

// Put a stroke on the paper, and take its ink off what is still missing
const lay = (part, ink, list = strokes) => {
  const { profile, cover } = NIBS[ink]
  for (const [px, py, way] of part) {
    const [nx, ny] = [-Math.sin(way), Math.cos(way)]
    for (let d = -2; d <= 2; d += 1) {
      const i = Math.round(py + ny * d) * W + Math.round(px + nx * d)
      // Steps are two dots apart, so each counts for both
      for (let c = 0; c < 3; c += 1) {
        const loss = inkOf[ink][c] * cover * profile[d + 2]
        missing[c][i] -= loss
        const j = Math.round(py + ny * d + Math.sin(way)) * W + Math.round(px + nx * d + Math.cos(way))
        if (j !== i) missing[c][j] -= loss
      }
    }
  }
  list[ink].push(part)
}
// Strokes that are no more important than others. They are mixed in evenly at the end
const jacket = INKS.map(() => [])
const need = (i) => missing[0][i] + missing[1][i] + missing[2][i]
const gains = new Float32Array(600)
const attempt = (x, y, bar, patience) => {
  const at = y * W + x
  const m = material[at]
  if (m === LAWN && !grows(x, y)) return false
  if (m === CLOTH || m === BARE) return false // The jacket is drawn on its own, below
  const { inks } = MATERIALS[m]
  const longest = inShade[at] ? 7.5 : MATERIALS[m].longest
  // Long strokes first, and short ones only to finish
  const shortest = (inShade[at] ? 0.9 : MATERIALS[m].shortest) * patience * (1 - face[at] * 0.4)
  if (m !== LAWN) bar *= 0.36
  const path = trace(x, y, direction[at], longest * (0.45 + random() * 0.55) * (m === LAWN ? 0.45 + kept[at] * 0.55 : 1 - face[at] * 0.35), m === FUR ? (random() - 0.5) * 0.3 : 0)
  if ((path.length - 1) * STEP < shortest * DOTS) return false
  let best = null
  for (const ink of inks) {
    const black = ink === BLACK || ink === FINE_BLACK
    if (black && soot[at] < 0.3) continue
    if (m === LAWN && ink === MIST && !(inShade[at] && blade[at] > 0.7 && sky[at] > 0.4 && random() < 0.3 && shadeNear[at] > 0.9)) continue
    // The gaps between the blades are dark
    if (inShade[at] && blade[at] < 0.3 && open[at] < 0.5 && ink !== BLACK && ink !== DEEP_GREEN && !(ink === UMBER && toast[at] > 0.5)) continue
    // Only light blades reach the edge of the heart
    if (m === LAWN && kept[at] < 0.4 && ink !== LIGHT_GREEN && (ink !== GRASS_GREEN || kept[at] < 0.15)) continue
    if (!black && solid[at] > 0.5) continue
    if ((ink === FINE_UMBER || black) && sunlit[at] > 0.4 && need(at) < 1.1) continue
    const a = inkOf[ink]
    const { profile, cover } = NIBS[ink]
    const power = (a[0] * a[0] + a[1] * a[1] + a[2] * a[2])
    // How much each step along the stroke would help
    path.forEach(([px, py, way], k) => {
      let sum = 0
      const [nx, ny] = [-Math.sin(way), Math.cos(way)]
      for (let d = -2; d <= 2; d += 1) {
        const i = Math.round(py + ny * d) * W + Math.round(px + nx * d)
        const c = cover * profile[d + 2]
        sum += c * (2 * (missing[0][i] * a[0] + missing[1][i] * a[1] + missing[2][i] * a[2]) - c * power)
      }
      if (black && soot[Math.round(py) * W + Math.round(px)] < 0.22) sum -= 3
      gains[k] = sum - bar * (0.35 + power * 0.65)
    })
    // The best unbroken part of the path
    let [run, start, from, to, top] = [0, 0, 0, -1, 0]
    for (let k = 0; k < path.length; k += 1) {
      if (run <= 0) { run = 0; start = k }
      run += gains[k]
      if (run > top) { top = run; from = start; to = k }
    }
    if ((to - from) * STEP < shortest * DOTS) continue
    if (!best || top > best.top) best = { top, from, to, ink, a }
  }
  if (!best) return false
  const part = path.slice(best.from, best.to + 1)
  lay(part, best.ink)
  return true
}

const spot = ([x, y]) => [(x - CROP.x) * SCALE, (y - CROP.y) * SCALE]
// A curve through points in the photo's pixels, moved sideways by some dots
const through = (points, side = 0) => {
  const at = points.map(spot)
  const get = (i) => at[clamp(i, 0, at.length - 1)]
  const out = []
  for (let i = 0; i < at.length - 1; i += 1) {
    const [a, b, c, d] = [get(i - 1), get(i), get(i + 1), get(i + 2)]
    const count = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / STEP))
    for (let k = 0; k < count + (i === at.length - 2 ? 1 : 0); k += 1) {
      const t = k / count
      const [x, y] = [0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3))
      out.push([x, y, 0])
    }
  }
  return out.map(([x, y], i) => {
    const [p, q] = [out[Math.max(0, i - 1)], out[Math.min(out.length - 1, i + 1)]]
    const way = Math.atan2(q[1] - p[1], q[0] - p[0])
    return [x - Math.sin(way) * side, y + Math.cos(way) * side, way]
  })
}
// The features of her face, traced from the photo: the line of her mouth, dark at the corner,
// her pink lip under it, and the one dark mark beside her muzzle
const MOUTH = [[250.5, 329.5], [255, 325.5], [260, 322.3], [264, 319.5], [265.3, 316]]
for (const side of [0, 0.8]) lay(through(MOUTH, side), FINE_BLACK)
lay(through(MOUTH.slice(1, 4), -0.9), FINE_BLACK)
for (const side of [2.6, 4.2]) lay(through(MOUTH.slice(1), side), ROSE)
lay(through([[254, 334], [259, 331], [263, 328]]), ROSE)
for (const side of [-1, 0.6, 2]) lay(through([[241.5, 332.5], [244, 336], [246, 341.5]], side), side === 0.6 ? FINE_BLACK : FINE_UMBER)

// Hairs that stick out over the grass. Pale ones are bare paper, and some have a grey side
for (const part of inkedStrays) if (random() < 0.35) lay(part.slice(0, 5), random() < 0.5 ? FINE_UMBER : FINE_BLACK)
strays.forEach((part, k) => { if (k % 5 === 0) lay(part, GREY) })

for (const [bar, tries, patience] of [[1.1, 4, 3], [0.8, 4, 2.4], [0.55, 5, 1.8], [0.4, 5, 1.4], [0.28, 6, 1], [0.18, 6, 1]]) {
  for (let pass = 0; pass < tries; pass += 1) {
    let made = 0
    // One try in every small square, at its neediest dot, in a mixed order
    const cell = 5
    const [across, down] = [Math.floor((W - 12) / cell), Math.floor((H - 12) / cell)]
    const order = Uint32Array.from({ length: across * down }, (_, i) => i)
    for (let i = order.length - 1; i > 0; i -= 1) { const j = Math.floor(random() * (i + 1)); const t = order[i]; order[i] = order[j]; order[j] = t }
    const [ox, oy] = [Math.floor(random() * cell), Math.floor(random() * cell)]
    for (const index of order) {
      const [left, top] = [6 + ox + (index % across) * cell, 6 + oy + Math.floor(index / across) * cell]
      let [bx, by, most] = [0, 0, 0.12]
      for (let k = 0; k < 6; k += 1) {
        const [x, y] = [Math.min(W - 6, left + Math.floor(random() * cell)), Math.min(H - 6, top + Math.floor(random() * cell))]
        const n = need(y * W + x)
        if (n > most) { most = n; bx = x; by = y }
      }
      if (bx && attempt(bx, by, bar, patience)) made += 1
    }
    if (made < 60) break
  }
}

// White fur is never quite empty: a few faint hairs, in loose locks
for (let k = 0; k < 52000; k += 1) {
  const [x, y] = [20 + random() * (W - 40), 20 + random() * (H - 40)]
  const i = at(x, y)
  if (material[i] !== FUR || calm[i] < 0.7 || need(i) < -0.12 || random() > 0.15 + thick[i] * 0.85) continue
  const part = trace(x, y, direction[i], (2.4 + random() * 3.4) * (1 - face[i] * 0.4), (random() - 0.5) * 0.35)
  if (part.length > 5) lay(part, random() < 0.82 ? GREY : MIST)
}

// 6. The jacket is made of several things, and each is drawn its own way. The smooth cloth is short
// strokes, so close that they melt into one colour. Round her neck they follow the gathers. The
// fastening on her chest is fuzzy, with her own hair caught in it, so that is dots and loose hairs.
// Edges and seams are lines and stitches
const dim = blur(light, 1.8)
const [warmth, cool] = [blur(colour[0], 6), blur(colour[2], 6)]
const strength = blur(colour[0].map((n, i) => { const [a, b] = [Math.max(n, colour[1][i], colour[2][i]), Math.min(n, colour[1][i], colour[2][i])]; return (a - b) / (a + 0.02) }), 5)
const inJacket = []
for (let i = 0; i < W * H; i += 1) if (material[i] === CLOTH) inJacket.push(i)
const isCloth = (x, y) => within(x, y, 3) && material[at(x, y)] === CLOTH
const [chestX, chestY] = spot([398, 398])
const fuzz = (i) => (Math.hypot(i % W - chestX, Math.floor(i / W) - chestY) < 145 ? 1 - ramp(strength[i], 0.33, 0.42) : 0)
// How dark each spot is, among all of the smooth cloth, and next to the cloth around it
const smoothCloth = inJacket.filter((i) => fuzz(i) < 0.5)
const tones = Float32Array.from(smoothCloth, (i) => dim[i]).sort()
const rank = (n) => { let [low, high] = [0, tones.length]; while (low < high) { const mid = (low + high) >> 1; if (tones[mid] < n) low = mid + 1; else high = mid } return low / tones.length }
const clothOnlyMap = Float32Array.from(material, (m) => (m === CLOTH ? 1 : 0))
const clothShare = blur(clothOnlyMap, 12)
const clothNear = blur(light.map((n, i) => n * clothOnlyMap[i]), 12).map((n, i) => n / Math.max(0.05, clothShare[i]))
const shade = (i) => clamp((1 - rank(dim[i])) * 0.6 + 0.29 + (clothNear[i] - dim[i]) * 3.2)
// Plum in the sun, and violet where only the sky lights the cloth
const blue = (i) => ramp(warmth[i] - cool[i], 0.1, -0.09)
// Which way the cloth runs: along its folds where the photo shows them, and round her body elsewhere
const [foldXX, foldXY, foldYY] = tensor(2, 7)
const ends = (list) => list.reduce(([a, b], n) => [Math.min(a, n), Math.max(b, n)], [Infinity, 0])
const [[clothLeft, clothRight], [clothTop, clothBottom]] = [ends(inJacket.map((i) => i % W)), ends(inJacket.map((i) => Math.floor(i / W)))]
const wayOf = (i) => {
  const [x, y] = [i % W, Math.floor(i / W)]
  const along = ((x - (clothLeft + clothRight) / 2) * 0.985 + (y - (clothTop + clothBottom) / 2) * 0.17) / ((clothRight - clothLeft) * 0.62)
  const sag = Math.atan(-0.64 * along) + 0.17
  const [d, e] = [foldXX[i] - foldYY[i], 2 * foldXY[i]]
  const size = Math.hypot(d, e)
  const clear = ramp(size / (foldXX[i] + foldYY[i] + 1e-7), 0.35, 0.7) * ramp(size, 0.00002, 0.0002) * ramp(fromClothEdge[i], 2, 9)
  const fold = Math.atan2(e, d) + Math.PI
  return Math.atan2(Math.sin(fold) * clear + Math.sin(sag * 2) * (1 - clear), Math.cos(fold) * clear + Math.cos(sag * 2) * (1 - clear)) / 2
}
const fromClothEdge = distanceTo((i) => material[i] !== CLOTH)
const inked = new Uint8Array(W * H)
const clothStroke = (i, long, loose) => {
  const [x, y, way] = [i % W, Math.floor(i / W), wayOf(i) + (random() + random() - 1) * loose]
  const half = (turn) => {
    const points = []
    let [u, v, last] = [x, y, way + turn]
    for (let far = 0; far < long / 2; far += STEP) {
      u += Math.cos(last) * STEP; v += Math.sin(last) * STEP
      if (!isCloth(u, v) || fuzz(at(u, v)) > 0.6) break
      points.push([u, v])
      let next = wayOf(at(u, v)) + way - wayOf(i)
      if (Math.cos(next - last) < 0) next += Math.PI
      last += clamp(Math.atan2(Math.sin(next - last), Math.cos(next - last)), -0.12, 0.12)
    }
    return points
  }
  return [...half(Math.PI).reverse(), [x, y], ...half(0)]
}
// The colour of the cloth. Where it catches the light the strokes are further apart
for (let k = smoothCloth.length * 3; k > 0; k -= 1) {
  const i = smoothCloth[Math.floor(random() * smoothCloth.length)]
  const tone = shade(i)
  if (inked[i] || tone < 0.12 + random() * 0.2) continue
  const stroke = clothStroke(i, 7 + random() * 24 * (0.3 + 0.7 * k / (smoothCloth.length * 3)), 0.3)
  if (stroke.length < 3 || stroke.reduce((n, [u, v]) => n + inked[at(u, v)], 0) / stroke.length > 0.3) continue
  const apart = tone < 0.22 ? 3 : tone < 0.33 ? 2 : 1
  for (const [u, v] of stroke) for (let b = 1 - apart; b <= apart; b += 1) for (let a = 1 - apart; a <= apart; a += 1) if (a + b < 2 * apart) inked[at(u + a, v + b)] = 1
  jacket[random() < blue(i) + (tone > 0.88 ? 0.25 : 0) ? VIOLET : PLUM].push(stroke)
}
// Shade in the folds: a second layer, violet over the plum, and black only in the deepest
for (let k = 0; k < smoothCloth.length * 0.11; k += 1) {
  const i = smoothCloth[Math.floor(random() * smoothCloth.length)]
  const deep = ramp(shade(i), 0.68, 1) * 0.75 + ramp(clothNear[i] - dim[i], 0.025, 0.1) * 0.6
  if (random() > deep * 0.55) continue
  const stroke = clothStroke(i, 8 + random() * 16, 0.16)
  if (stroke.length > 3) jacket[deep > 0.8 && random() < 0.3 ? BLACK : VIOLET].push(stroke)
}
// Dots keep their distance from each other. A grid of small squares makes them quick to find
const SQUARE = 2
const wideGrid = Math.ceil(W / SQUARE)
const marks = new Map()
const crowded = (x, y, room) => {
  const reach = Math.ceil(room / SQUARE)
  const [u, v] = [Math.floor(x / SQUARE), Math.floor(y / SQUARE)]
  for (let b = v - reach; b <= v + reach; b += 1) {
    for (let a = u - reach; a <= u + reach; a += 1) for (const [p, q] of marks.get(b * wideGrid + a) ?? []) if ((p - x) ** 2 + (q - y) ** 2 < room * room) return true
  }
  const square = v * wideGrid + u
  if (!marks.has(square)) marks.set(square, [])
  marks.get(square).push([x, y])
  return false
}
for (let k = inJacket.length * 3; k > 0; k -= 1) {
  const i = inJacket[Math.floor(random() * inJacket.length)]
  const [x, y] = [i % W + random() - 0.5, Math.floor(i / W) + random() - 0.5]
  const rough = fuzz(i) > 0.5
  if (rough) {
    // The fuzzy patch: plum shows between tufts of pale hair
    const grain = clamp((0.86 - hair[i]) / 0.5)
    if (crowded(x, y, 1.9 + (1 - grain) ** 1.6 * 5)) continue
    const dice = random()
    if (random() < 0.24) {
      const loose = bend(x, y, random() * Math.PI * 2, 5 + random() * 9, (random() - 0.5) * 2.4)
      if (loose.every(([u, v]) => isCloth(u, v))) jacket[dice < 0.45 ? GREY : dice < 0.7 ? MIST : dice < 0.85 ? FINE_UMBER : PLUM].push(loose)
    } else jacket[dice < 0.12 ? ROSE : dice < 0.12 + 0.6 * grain + 0.2 ? PLUM : VIOLET].push([[x - 0.35, y], [x + 0.35, y]])
  } else if (!inked[i] && shade(i) < 0.42) {
    // Where the cloth shines, dots soften the ends of the strokes
    if (!crowded(x, y, 2.6)) jacket[random() < 0.45 ? ROSE : random() < blue(i) ? VIOLET : PLUM].push([[x - 0.35, y], [x + 0.35, y]])
  }
}
// The flap over her chest has a rolled edge, with a little shade under it. The other seams only show
// here and there
const FLAP = [[361.8, 452], [370.8, 442.8], [391.7, 441.9], [408.2, 444.3], [416.3, 456.9], [420.2, 477.9], [421.1, 498.8], [424.1, 525.8], [436.7, 552.8], [460.7, 570.1], [487.6, 576.7]]
const SEAMS = [[[361.8, 452], [359.7, 489.8], [352.8, 537.8]], [[359.7, 491.3], [391.7, 492.8], [418.1, 499.4]], [[319.8, 521.3], [355.8, 523.7], [382.8, 525.8], [409.7, 530.3]]]
const sew = (points, ink, on, off) => {
  let run = []
  let left = on
  const finish = () => { if (run.length > 1) jacket[ink].push(run); run = [] }
  for (const [x, y] of points) {
    if (left > 0 && isCloth(x, y)) run.push([x, y]); else finish()
    left -= 1
    if (left <= -off) { finish(); left = on * (0.7 + random() * 0.6) }
  }
  finish()
}
for (const side of [0, 1.2]) sew(through(FLAP, side), BLACK, 40, 2)
for (const side of [-3.4, 3.8]) sew(through(FLAP, side), VIOLET, 30, 3)
for (const seam of SEAMS) sew(through(seam), VIOLET, 9, 5)
// Walk round the edge of a mask, and return each ring of points
function edgesOf (inside) {
  const seen = new Uint8Array(W * H)
  const rings = []
  const turn = [[1, 0], [0, 1], [-1, 0], [0, -1]]
  for (let y = 5; y < H - 5; y += 1) {
    for (let x = 5; x < W - 5; x += 1) {
      if (seen[y * W + x] || !inside(x, y) || inside(x, y - 1)) continue
      // Keep the outside on the left hand
      const ring = []
      let [u, v, way] = [x, y, 0]
      do {
        if (way === 0) seen[v * W + u] = 1
        ring.push([u, v])
        const left = turn[(way + 3) % 4]
        if (inside(u + left[0], v + left[1])) { way = (way + 3) % 4; u += left[0]; v += left[1] } else if (inside(u + turn[way][0], v + turn[way][1])) { u += turn[way][0]; v += turn[way][1] } else way = (way + 1) % 4
      } while ((u !== x || v !== y || way !== 0) && ring.length < 40000)
      if (ring.length < 300) continue
      const smooth = ring.map((_, k) => [0, 1].map((n) => { let sum = 0; for (let d = -5; d <= 5; d += 1) sum += ring[(k + d + ring.length) % ring.length][n]; return sum / 11 }))
      rings.push(smooth.filter((_, k) => k % 4 === 0))
    }
  }
  return rings
}
// A bound edge where the jacket meets the coat, with a row of stitches inside it
const near2 = (x, y, kind, far) => [[far, 0], [-far, 0], [0, far], [0, -far], [far, far], [-far, far], [far, -far], [-far, -far]].some(([u, v]) => material[clamp(Math.round(y + v), 0, H - 1) * W + clamp(Math.round(x + u), 0, W - 1)] === kind)
const { data: clothOnly } = await sharp(Buffer.from(material.map((m) => (m === CLOTH ? 255 : 0))), { raw: { width: W, height: H, channels: 1 } }).blur(2.2).raw().toBuffer({ resolveWithObject: true })
const lanes = clothOnly.length / (W * H)
for (const points of edgesOf((x, y) => clothOnly[(y * W + x) * lanes] > 127)) {
  let along = 0
  let carry = 0
  let run = []
  let pen = BLACK
  const finish = () => { if (run.length > 6) jacket[pen].push(run); run = [] }
  for (let i = 1; i < points.length; i += 1) {
    const [a, b] = [points[i - 1], points[i]]
    const long = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (long < 0.01) continue
    const [nx, ny] = [-(b[1] - a[1]) / long, (b[0] - a[0]) / long]
    for (; carry < long; carry += STEP) {
      const d = carry
      const p = [a[0] + ((b[0] - a[0]) * d) / long, a[1] + ((b[1] - a[1]) * d) / long]
      // The edge is dark in the shade, thinner in the light, and lost where the sun is brightest
      const bright = calm[Math.round(p[1]) * W + Math.round(p[0])] + 0.12 * Math.sin(along * 0.045)
      const wanted = bright < 0.3 ? BLACK : VIOLET
      if (wanted !== pen) { finish(); pen = wanted }
      if (bright < 0.7 && near2(p[0], p[1], CLOTH, 3) && near2(p[0], p[1], FUR, 3)) run.push(p)
      else finish()
      if (run.length > 200) finish()
      along += 1
      if (along % 5 === 0) {
        for (const side of [1, -1]) {
          const q = [p[0] + nx * side * 1.5 * DOTS, p[1] + ny * side * 1.5 * DOTS]
          const r = [q[0] + ((b[0] - a[0]) / long) * 4, q[1] + ((b[1] - a[1]) / long) * 4]
          if (isCloth(...q) && isCloth(...r) && near2(p[0], p[1], FUR, 3)) jacket[BLACK].push([q, r])
        }
      }
    }
    carry -= long
  }
  finish()
}
// Mixed in evenly, so a drawing with less detail still has all of the jacket, more loosely
jacket.forEach((list, ink) => {
  const mixed = [...strokes[ink].map((stroke, i) => [i / strokes[ink].length, stroke]), ...list.map((stroke) => [random(), stroke])]
  strokes[ink] = mixed.sort(([a], [b]) => a - b).map(([, stroke]) => stroke)
})

// The page is laid out round what is drawn so far
const frame = [Infinity, Infinity, 0, 0]
for (const [x, y] of strokes.flat(2)) { frame[0] = Math.min(frame[0], x / DOTS); frame[1] = Math.min(frame[1], y / DOTS); frame[2] = Math.max(frame[2], x / DOTS); frame[3] = Math.max(frame[3], y / DOTS) }

// The kick: torn blades fly from her foot, out of the heart. Most are near it, and they fall in a curve
const [footX, footY] = spot([690, 222])
state = 41 // Its own numbers, so the kick stays the same when other parts change
for (let k = 0, tries = 0; k < 52 && tries < 5000; tries += 1) {
  const [aim, speed, time] = [-0.75 + (random() - 0.5) * 1.5, 70 + random() ** 1.4 * 330, 0.3 + random() * 0.7]
  const [x, y] = [footX + 16 + Math.cos(aim) * speed * time, footY - 6 + Math.sin(aim) * speed * time + 175 * time * time]
  const far = Math.hypot(x - footX, y - footY)
  const part = bend(x, y, aim + (random() - 0.5) * 2.8, Math.max(10, 46 - far * 0.07) * (0.5 + random() * 0.6), (random() - 0.5) * 2.6)
  if (far < 26 || !part.every(([u, v]) => within(u, v, 12) && material[at(u, v)] === LAWN && u < (frame[2] + 95) * DOTS && v > (frame[1] - 19) * DOTS && kept[at(u, v)] < 0.1)) continue
  k += 1
  const dice = random()
  strokes[dice < 0.46 ? LIGHT_GREEN : dice < 0.72 ? GRASS_GREEN : dice < 0.88 ? DEEP_GREEN : UMBER].push(part)
}

// 7. Save, in the order they were drawn: the strokes that matter most come first.
// Each is a count, a start, then steps, all in 1/50 mm.
let metres = 0
const layers = strokes.map((list) => {
  const bytes = []
  for (const part of list) {
    const points = part.filter((_, i) => i % 2 === 0 || i === part.length - 1).map(([x, y]) => [Math.round((x / DOTS) * 50), Math.round((y / DOTS) * 50)])
    bytes.push(points.length, points[0][0] & 255, points[0][0] >> 8, points[0][1] & 255, points[0][1] >> 8)
    for (let i = 1; i < points.length; i += 1) {
      const [dx, dy] = [points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]]
      bytes.push(dx + 128, dy + 128)
      metres += Math.hypot(dx, dy) / 50000
    }
  }
  return Buffer.from(bytes).toString('base64')
})
fs.writeFileSync('src/assets/portraits/bailey.js', `// Made by tools/ink-photo.js from a family photo. Strokes only, in 1/50 mm\nexport default ${JSON.stringify({
  ...SIZE, frame: frame.map((n) => Math.round(n * 50) / 50), inks: INKS.map(([name, color, width], i) => ({ name, color, width, count: strokes[i].length, data: layers[i] }))
})}\n`)
console.log(strokes.map((list, i) => `${INKS[i][0]} ${list.length}`).join(', '), `| ${strokes.reduce((n, l) => n + l.length, 0)} strokes, ${metres.toFixed(0)} m, ${((Date.now() - t0) / 1000).toFixed(0)} s`)
