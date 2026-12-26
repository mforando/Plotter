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
const PHOTO = 'baileygrass.jpg'
// The part of the photo to draw, in its pixels, and the size of the drawing in mm
const CROP = { x: -40, y: 120, width: 996 }
const SIZE = { width: 500, height: 430 }
// The page is about 0.6 of this size, so a 0.25 mm pen there is a 0.4 mm line here
const LINE = 0.4
const DOTS = 5 // working dots per mm
const [W, H] = [SIZE.width * DOTS, SIZE.height * DOTS]
const SCALE = W / CROP.width

export const INKS = [
  ['Light green', '#a9bf4f'], ['Rose', '#dd968a'], ['Mist blue', '#93a2c4'], ['Warm grey', '#a5988f'], ['Grass green', '#64912a'],
  ['Umber', '#80592f'], ['Deep green', '#2c5a30'], ['Plum', '#93226c'], ['Violet', '#4b2b7c'], ['Black', '#1d1826']
]
const [LIGHT_GREEN, ROSE, MIST, GREY, GRASS_GREEN, UMBER, DEEP_GREEN, PLUM, VIOLET, BLACK] = INKS.keys()
const LAWN = 0; const FUR = 1; const CLOTH = 2
// Each material has its own inks, and strokes of its own length in mm
const MATERIALS = [
  { inks: [LIGHT_GREEN, GRASS_GREEN, DEEP_GREEN, UMBER, MIST, BLACK], longest: 11, shortest: 1.7, strength: 0.96 },
  { inks: [ROSE, MIST, GREY, UMBER, BLACK], longest: 7, shortest: 0.55, strength: 1.04 },
  { inks: [], longest: 0, shortest: 0, strength: 1 }
]

let state = 7
const random = () => {
  state = (state + 0x6d2b79f5) | 0
  let t = Math.imul(state ^ (state >>> 15), 1 | state)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const clamp = (n, low = 0, high = 1) => Math.max(low, Math.min(high, n))
const ramp = (n, low, high) => { const t = clamp((n - low) / (high - low)); return t * t * (3 - 2 * t) }

const blur = (from, sigma) => {
  const reach = Math.ceil(sigma * 2.6)
  const kernel = Array.from({ length: reach * 2 + 1 }, (_, i) => Math.exp(-((i - reach) ** 2) / (2 * sigma * sigma)))
  const total = kernel.reduce((a, b) => a + b)
  const pass = (source, step, count, stride, lanes) => {
    const out = new Float32Array(source.length)
    for (let lane = 0; lane < lanes; lane += 1) {
      for (let i = 0; i < count; i += 1) {
        let sum = 0
        for (let k = -reach; k <= reach; k += 1) sum += source[lane * stride + clamp(i + k, 0, count - 1) * step] * kernel[k + reach]
        out[lane * stride + i * step] = sum / total
      }
    }
    return out
  }
  return pass(pass(from, 1, W, W, H), W, H, 1, W)
}

// 1. The photo at drawing size
const cropHeight = Math.round(H / SCALE)
// A stick lay on the lawn beside her ear. Grass from next to it covers it
const upright = await sharp(PHOTO).rotate().removeAlpha().png().toBuffer()
const grass = await sharp(upright).extract({ left: 112, top: 356, width: 24, height: 42 }).png().toBuffer()
const lawn = await sharp(upright).composite([{ input: grass, left: 146, top: 356 }]).png().toBuffer()
// The heart is a little wider than the photo, so the lawn is mirrored past its edges
const PAST = 60
const wider = await sharp(lawn).extend({ left: PAST, right: PAST, extendWith: 'mirror' }).png().toBuffer()
const { data } = await sharp(wider)
  .extract({ left: CROP.x + PAST, top: CROP.y, width: CROP.width, height: cropHeight })
  .resize(W, H, { fit: 'fill', kernel: 'lanczos3' }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const colour = [0, 1, 2].map((c) => Float32Array.from({ length: W * H }, (_, i) => data[i * 3 + c] / 255))
const light = Float32Array.from({ length: W * H }, (_, i) => colour[0][i] * 0.3 + colour[1][i] * 0.59 + colour[2][i] * 0.11)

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
const [dog, hole, vest, arm, shadow] = await Promise.all([SHAPES.dog, SHAPES.hole, rounded(SHAPES.vest), rounded(SHAPES.arm), SHAPES.shadow].map(paint))
const material = Uint8Array.from({ length: W * H }, (_, i) => dog[i] < 128 || hole[i] > 127 ? LAWN : vest[i] > 127 && arm[i] < 128 ? CLOTH : FUR)

// 3. The missing ink: how much of each colour of light the paper has to lose
const softLight = blur(light, 14)
const around = blur(light, 24)
// How far each spot is from the dog or her shadow, and from the shadow alone, in dots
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
const fromShade = distanceTo((i) => shadow[i] > 127)
// The lawn is a heart, like the icon: round at the top, with a shallow dip. These are the curves
// of its right half, from the dip to the point, and `size` is how many mm one unit is
const HEART = { x: 232, y: 188, size: 22 }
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
// The lawn was dry and yellow that day. It is drawn greener than it was
const GREENER = [0.8, 1.03, 0.82]
// Her shadow is not one tone. `open` is how much light reaches each part of it in the photo, from
// the near-black hollows (0) to the parts lit by the sky (1). `blade` is how clearly a blade
// stands out from the grass around it, and `depth` is how dark the gaps between them are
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
      keep = heart > 1 ? 0 : 1 - ramp(heart + (patches[i] * 0.02 + drift[i] * 0.02), 0.77, 1.01)
      keep = Math.max(keep, 1 - ramp(fromShade[i], 0, 45))
      kept[i] = keep
    }
    if (m === FUR) {
      sunlit[i] = ramp(calm[i], 0.68, 0.82)
      solid[i] = darkFur[i] * Math.max(ramp(darkLight[i] - hair[i], 0.035, 0.075), ramp(0.17 - hair[i], 0, 0.04))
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
        } else n = (0.76 - sharp - (softLight[i] - 0.5) * 0.25) / 0.72
        n *= 0.35 + keep * 0.65
      } else if (m === FUR) {
        // Markings are grey and brown, but shade on white fur is blue. Darken one and lighten the other
        const warm = colour[0][i] - colour[2][i]
        const marked = ramp(warm, -0.075, 0.03) * ramp(0.86 - light[i], 0.06, 0.3)
        const contrast = clamp((around[i] - light[i]) * 0.75, -0.14, 0.2)
        n = (0.965 - sharp + contrast) / 0.94
        n = n * (0.72 + marked * 0.3) + soot[i] * 0.3
        n += sunlit[i] * (clamp((furColour[c][i] - smooth[c][i]) * 2.4, 0, 0.42) + clamp((0.985 - smooth[c][i]) * 0.55, 0, 0.14))
        n += solid[i] * 0.9
      } else n = (0.94 - sharp) / 0.9 + soot[i] * 0.12
      missing[c][i] = clamp(n, m === LAWN ? -0.12 : -0.05, 1 + solid[i] * 0.75 + inShade[i] * 0.2) * MATERIALS[m].strength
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
  direction[i] = Math.atan2(s2, c2) / 2 + Math.PI / 2
}

// 5. Draw. Each line, seen from far enough away to blend with its neighbours
const inkOf = INKS.map(([, hex]) => [1, 3, 5].map((k) => 1 - parseInt(hex.slice(k, k + 2), 16) / 255))
const PROFILE = [-2, -1, 0, 1, 2].map((d) => Math.exp(-(d * d) / 2.2))
const cover = (LINE * DOTS) / PROFILE.reduce((a, b) => a + b)
const strokes = INKS.map(() => [])
const STEP = 2

// Where the lawn fades out, each spot either grows or stays bare, so it thins evenly
const chance = Float32Array.from({ length: Math.ceil(W / 6) * Math.ceil(H / 6) }, random)
const grows = (x, y) => chance[Math.floor(y / 6) * Math.ceil(W / 6) + Math.floor(x / 6)] < kept[y * W + x] ** 1.6 * 1.02

const trace = (x, y, way, longest) => {
  // Follow the direction both ways from the start, within one material
  const home = material[Math.round(y) * W + Math.round(x)]
  // Blades of grass are stiffer than fur and folds
  const [sharpest, bend] = home !== LAWN ? [0.9, 0.3] : inShade[Math.round(y) * W + Math.round(x)] ? [0.8, 0.16] : [0.7, 0.075]
  const arms = [1, -1].map((sign) => {
    const points = []
    let [px, py, last] = [x, y, way + (sign < 0 ? Math.PI : 0)]
    for (let far = STEP; far <= longest * DOTS * 0.5; far += STEP) {
      let angle = direction[Math.round(py) * W + Math.round(px)]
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
  return [...arms[1].reverse(), [x, y, way], ...arms[0]]
}

const need = (i) => missing[0][i] + missing[1][i] + missing[2][i]
const gains = new Float32Array(600)
const attempt = (x, y, bar, patience) => {
  const at = y * W + x
  const m = material[at]
  if (m === LAWN && !grows(x, y)) return false
  if (m === CLOTH) return false // The jacket is drawn on its own, below
  const { inks } = MATERIALS[m]
  const longest = inShade[at] ? 7.5 : MATERIALS[m].longest
  // Long strokes first, and short ones only to finish
  const shortest = (inShade[at] ? 0.9 : MATERIALS[m].shortest) * patience
  if (m !== LAWN) bar *= 0.62
  const path = trace(x, y, direction[at], longest * (0.45 + random() * 0.55) * (m === LAWN ? 0.45 + kept[at] * 0.55 : 1))
  if ((path.length - 1) * STEP < shortest * DOTS) return false
  let best = null
  for (const ink of inks) {
    if (ink === BLACK && soot[at] < 0.3) continue
    if (m === LAWN && ink === MIST && !(inShade[at] && blade[at] > 0.7 && sky[at] > 0.4 && random() < 0.3 && shadeNear[at] > 0.9)) continue
    // The gaps between the blades are dark
    if (inShade[at] && blade[at] < 0.3 && open[at] < 0.5 && ink !== BLACK && ink !== DEEP_GREEN && !(ink === UMBER && toast[at] > 0.5)) continue
    // Only light blades reach the edge of the heart
    if (m === LAWN && kept[at] < 0.4 && ink !== LIGHT_GREEN && (ink !== GRASS_GREEN || kept[at] < 0.15)) continue
    if (ink !== BLACK && solid[at] > 0.5) continue
    if ((ink === UMBER || ink === BLACK) && sunlit[at] > 0.4 && need(at) < 1.1) continue
    const a = inkOf[ink]
    const power = (a[0] * a[0] + a[1] * a[1] + a[2] * a[2])
    // How much each step along the stroke would help
    path.forEach(([px, py, way], k) => {
      let sum = 0
      const [nx, ny] = [-Math.sin(way), Math.cos(way)]
      for (let d = -2; d <= 2; d += 1) {
        const i = Math.round(py + ny * d) * W + Math.round(px + nx * d)
        const c = cover * PROFILE[d + 2]
        sum += c * (2 * (missing[0][i] * a[0] + missing[1][i] * a[1] + missing[2][i] * a[2]) - c * power)
      }
      if (ink === BLACK && soot[Math.round(py) * W + Math.round(px)] < 0.22) sum -= 3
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
  for (const [px, py, way] of part) {
    const [nx, ny] = [-Math.sin(way), Math.cos(way)]
    for (let d = -2; d <= 2; d += 1) {
      const i = Math.round(py + ny * d) * W + Math.round(px + nx * d)
      // Steps are two dots apart, so each counts for both
      for (let c = 0; c < 3; c += 1) {
        const loss = best.a[c] * cover * PROFILE[d + 2]
        missing[c][i] -= loss
        const j = Math.round(py + ny * d + Math.sin(way)) * W + Math.round(px + nx * d + Math.cos(way))
        if (j !== i) missing[c][j] -= loss
      }
    }
  }
  strokes[best.ink].push(part)
  return true
}

const t0 = Date.now()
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

// 6. The jacket is woven, so it is not drawn like fur. Long lines wrap round the body and cross,
// more of them where it is darker, and its sheen is dots.
const jacket = INKS.map(() => [])
const dim = blur(light, 1.6)
const [warmth, cool] = [blur(colour[0], 5), blur(colour[2], 5)]
const isCloth = (x, y) => x > 2 && y > 2 && x < W - 3 && y < H - 3 && material[Math.round(y) * W + Math.round(x)] === CLOTH
const shade = (x, y) => {
  const i = Math.round(y) * W + Math.round(x)
  // Folds are stretched a little, so they show through the weave
  return clamp((0.68 - dim[i]) / 0.62 + (softLight[i] - dim[i]) * 1.3)
}
const inJacket = []
for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) if (material[y * W + x] === CLOTH) inJacket.push([x, y])
const [left, right, top, bottom] = inJacket.reduce(([a, b, c, d], [x, y]) => [Math.min(a, x), Math.max(b, x), Math.min(c, y), Math.max(d, y)], [W, 0, H, 0])
const heart = [(left + right) / 2, (top + bottom) / 2]
const reach = Math.hypot(right - left, bottom - top) / 2 + 40
const weave = (degrees, gap, bulge, wants) => {
  const [c, s] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)]
  for (let n = Math.ceil(-reach * 1.4 / (gap * DOTS)); n * gap * DOTS < reach * 1.4; n += 1) {
    // Neighbouring lines stop at different tones, for a smooth fade
    const step = (((n * 0.618034) % 1) + 1) % 1
    let [run, using] = [[], null]
    const finish = () => { if (run.length * STEP > 1.2 * DOTS) jacket[using].push(run); run = [] }
    for (let along = -reach; along <= reach; along += STEP) {
      const side = n * gap * DOTS + bulge * DOTS * (1 - (along / reach) ** 2 * 2.2)
      const [x, y] = [heart[0] + c * along - s * side, heart[1] + s * along + c * side]
      const ink = isCloth(x, y) ? wants(shade(x, y), step, Math.round(y) * W + Math.round(x)) : null
      if (ink !== using || run.length > 200) { if (using !== null) finish(); using = ink }
      if (ink !== null) run.push([x, y])
    }
    if (using !== null) finish()
  }
}
// In sunlight the cloth is plum, and where only the sky lights it, violet
const dye = (i, step) => (warmth[i] - cool[i] > -0.05 + step * 0.17 ? PLUM : VIOLET)
weave(38, 0.86, 9, (t, step, i) => (t > 0.12 + step * 0.26 ? dye(i, step) : null))
weave(-47, 0.86, -9, (t, step, i) => (t > 0.36 + step * 0.32 ? dye(i, step) : null))
weave(84, 0.86, 5, (t, step, i) => (t > 0.58 + step * 0.3 ? dye(i, 1 - step) : null))
weave(-4, 0.86, 5, (t, step) => (t > 0.77 + step * 0.2 ? BLACK : null))
// Dots, kept apart from each other
const spaced = new Uint8Array(W * H)
for (let k = inJacket.length * 0.9; k > 0; k -= 1) {
  const [x, y] = inJacket[Math.floor(random() * inJacket.length)]
  const t = shade(x, y)
  if (t > 0.5 || random() > 0.12 + t * 1.5) continue
  const room = Math.round((t > 0.22 ? 0.5 : 0.66) * DOTS)
  let free = isCloth(x + 1, y) && isCloth(x - 1, y)
  for (let v = -room; v <= room && free; v += 1) for (let u = -room; u <= room; u += 1) if (u * u + v * v <= room * room && spaced[clamp(y + v, 0, H - 1) * W + clamp(x + u, 0, W - 1)]) { free = false; break }
  if (!free) continue
  spaced[y * W + x] = 1
  jacket[t > 0.3 ? PLUM : random() < 0.6 ? ROSE : random() < 0.5 ? MIST : PLUM].push([[x - 0.35, y], [x + 0.35, y]])
}
// A bound edge where the jacket meets the coat, with a row of stitches inside it
const near2 = (x, y, kind, far) => [[far, 0], [-far, 0], [0, far], [0, -far], [far, far], [-far, far], [far, -far], [-far, -far]].some(([u, v]) => material[clamp(Math.round(y + v), 0, H - 1) * W + clamp(Math.round(x + u), 0, W - 1)] === kind)
for (const ring of [SHAPES.vest, SHAPES.arm]) {
  const points = rounded(ring).map(([x, y]) => [(x - CROP.x) * SCALE, (y - CROP.y) * SCALE])
  let along = 0
  let carry = 0
  let run = []
  const finish = () => { if (run.length > 6) jacket[BLACK].push(run); run = [] }
  for (let i = 1; i < points.length; i += 1) {
    const [a, b] = [points[i - 1], points[i]]
    const long = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (long < 0.01) continue
    const [nx, ny] = [-(b[1] - a[1]) / long, (b[0] - a[0]) / long]
    for (; carry < long; carry += STEP) {
      const d = carry
      const p = [a[0] + ((b[0] - a[0]) * d) / long, a[1] + ((b[1] - a[1]) * d) / long]
      if (near2(p[0], p[1], CLOTH, 3) && near2(p[0], p[1], FUR, 3)) run.push(p)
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
  ...SIZE, inks: INKS.map(([name, color], i) => ({ name, color, count: strokes[i].length, data: layers[i] }))
})}\n`)
console.log(strokes.map((list, i) => `${INKS[i][0]} ${list.length}`).join(', '), `| ${strokes.reduce((n, l) => n + l.length, 0)} strokes, ${metres.toFixed(0)} m, ${((Date.now() - t0) / 1000).toFixed(0)} s`)
