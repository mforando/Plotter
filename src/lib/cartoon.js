import { SAND, GREY, BROWN, RUST, SKY, BLUE_INK, GREEN, SUN, RED_INK, INK, boxOf, oval } from './beach.js'
import { clipPoints } from './clip.js'
import { accessory } from './dogs.js'
import { fillRings } from './flat.js'
import { removeHidden } from './hidden.js'
import { makeLine } from './lines.js'
import { createRandom } from './random.js'

// Cartoon dogs: clean outlines, big heads, flat colour and simple faces. A dog is about 100
// units tall. It faces right, 0, 0 is the sand under it, and up is negative.

// What makes each breed look like itself:
//   ears: flop, long, prick, bat or fold      coat: smooth, fluffy, curly or shaggy
//   tail: long, plume, curl or stub           legs: length in units
//   size: 1 is a middling dog                 marks: how its colours are laid out
const BREEDS = Object.fromEntries(`
affenpinscher fold shaggy stub 16 0.75 solid
airedale fold curly long 26 1.05 saddle
akita prick fluffy curl 24 1.1 bib
basenji prick smooth curl 28 0.9 bib
borzoi fold fluffy plume 32 1.15 patch
boxer fold smooth stub 28 1.05 mask
briard flop shaggy plume 24 1.1 solid
bulldog/english fold smooth stub 14 0.95 patch
bulldog/french bat smooth stub 14 0.8 bib
bullterrier/staffordshire fold smooth long 20 0.95 bib
chihuahua bat smooth long 18 0.65 solid
chow prick fluffy curl 20 1 solid
clumber long fluffy stub 16 1 white
collie/border flop fluffy plume 24 1 bib
corgi/cardigan bat smooth plume 10 0.85 bib
dachshund long smooth long 8 0.8 solid
dane/great fold smooth long 34 1.25 solid
deerhound/scottish fold shaggy long 34 1.2 solid
doberman prick smooth stub 32 1.1 tan
eskimo prick fluffy curl 20 0.95 white
german/shepherd prick fluffy plume 26 1.1 saddle
greyhound/italian fold smooth long 32 0.8 solid
havanese flop shaggy plume 14 0.75 patch
hound/afghan long shaggy long 30 1.15 solid
hound/basset long smooth long 9 0.95 saddle
hound/blood long smooth long 24 1.1 solid
husky prick fluffy curl 24 1 husky
keeshond prick fluffy curl 20 0.95 husky
labrador flop smooth long 24 1.05 solid
leonberg flop fluffy plume 24 1.2 mask
lhasa flop shaggy plume 12 0.75 patch
maltese flop shaggy plume 12 0.7 white
mexicanhairless bat smooth long 26 0.85 solid
mountain/bernese flop fluffy plume 24 1.2 tan
mountain/swiss flop smooth long 26 1.15 tan
otterhound long shaggy long 24 1.1 solid
papillon bat fluffy plume 14 0.7 patch
pekinese flop fluffy plume 9 0.75 mask
pembroke prick smooth stub 10 0.85 bib
pinscher/miniature prick smooth stub 24 0.7 tan
pointer/german flop smooth stub 28 1.05 spots
pomeranian prick fluffy curl 12 0.65 solid
poodle/standard long curly stub 28 1.05 solid
poodle/toy long curly stub 18 0.7 solid
pug fold smooth curl 14 0.75 solid
pyrenees flop fluffy plume 24 1.2 white
ridgeback/rhodesian flop smooth long 28 1.1 solid
rottweiler flop smooth stub 24 1.1 tan
rough/collie prick fluffy plume 24 1.1 bib
saluki long smooth plume 32 1.1 solid
samoyed prick fluffy curl 22 1.05 white
schnauzer/miniature fold shaggy stub 18 0.8 solid
setter/english long fluffy plume 26 1.05 spots
shiba prick smooth curl 20 0.85 bib
shihtzu flop shaggy plume 10 0.75 patch
spaniel/cocker long curly stub 18 0.9 solid
spaniel/japanese flop fluffy plume 12 0.7 patch
spaniel/welsh long fluffy stub 22 0.95 patch
springer/english long fluffy stub 22 1 patch
stbernard flop fluffy long 24 1.25 patch
terrier/fox fold curly long 22 0.8 patch
terrier/russell fold smooth long 18 0.75 patch
terrier/scottish prick shaggy long 10 0.8 solid
terrier/westhighland prick shaggy long 12 0.8 white
terrier/yorkshire prick shaggy stub 10 0.65 saddle
vizsla flop smooth long 28 1.05 solid
whippet fold smooth long 32 0.95 solid
william flop fluffy plume 22 1 patch`.trim().split('\n').map((row) => {
  const [breed, ears, coat, tail, legs, size, marks] = row.split(' ')
  return [breed, { ears, hair: coat, tail, legs: +legs, size: (+size) ** 0.75, marks }]
}))

const areaOf = (flat) => {
  let area = 0
  for (let i = 0; i < flat.length; i += 2) {
    const j = (i + 2) % flat.length
    area += flat[i] * flat[j + 1] - flat[j] * flat[i + 1]
  }
  return Math.abs(area / 2)
}

// A cartoon character from a traced photo: the breed gives the shape, the photo the colours
export const toonFrom = (dog, breed = dog.breed) => {
  const share = { black: 0, brown: 0, rust: 0, tan: 0, grey: 0 }
  for (const [pen, shade, ...rings] of dog.tones) {
    // Paler patches of black are mostly shadows
    if (pen in share) share[pen] += rings.reduce((sum, ring) => sum + areaOf(ring), 0) * (pen === 'black' && shade < 3 ? 0.4 : 1)
  }
  const most = (pens) => pens.reduce((best, pen) => share[pen] > share[best] ? pen : best)
  const ink = { black: INK, brown: BROWN, rust: RUST, tan: SAND, grey: GREY }
  const traits = BREEDS[breed]
  const warm = most(['tan', 'rust', 'brown'])
  const coat = {
    // The darkest breeds have photos full of highlights, so grey counts as black there
    solid: ink[share.black > share[warm] * 1.6 ? 'black' : share.grey > share[warm] * 2 ? 'grey' : warm],
    mask: ink[warm], saddle: ink[most(['tan', 'rust'])], tan: INK, husky: share.black > share.grey ? INK : GREY,
    bib: ink[share.black > share[warm] ? 'black' : warm]
  }[traits.marks]
  const mark = {
    patch: ink[share.black > share[warm] * 0.8 ? 'black' : warm], spots: ink[share.black > share[warm] ? 'black' : warm],
    mask: INK, saddle: INK, tan: ink[share.tan > share.rust ? 'tan' : 'rust']
  }[traits.marks]
  return { ...traits, breed, coat, mark }
}

// Points on a smooth curve through the given ones
const curve = (points, closed = true) => {
  const n = points.length
  const p = (i) => closed ? points[(i + n) % n] : points[Math.min(n - 1, Math.max(0, i))]
  const result = []
  for (let i = 0; i < (closed ? n : n - 1); i += 1) {
    const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)]
    for (let k = 0; k < 5; k += 1) {
      const t = k / 5
      result.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)))
    }
  }
  if (!closed) result.push(points[n - 1])
  return result
}

// A bumpy version of a ring or line, for fluffy fur
const fluff = (points, { bump = 7, height = 2, closed = true } = {}) => {
  const path = closed ? [...points, points[0]] : points
  const lengths = path.slice(1).map((b, i) => Math.hypot(b[0] - path[i][0], b[1] - path[i][1]))
  const total = lengths.reduce((sum, length) => sum + length, 0)
  const bumps = Math.max(3, Math.round(total / bump))
  const turn = closed && path.slice(1).reduce((sum, b, i) => sum + path[i][0] * b[1] - b[0] * path[i][1], 0) < 0 ? -1 : 1
  const steps = bumps * 5
  const result = []
  let [i, before] = [0, 0]
  for (let k = 0; k <= steps - (closed ? 1 : 0); k += 1) {
    const along = (total * k) / steps
    while (i < lengths.length - 1 && before + lengths[i] < along) { before += lengths[i]; i += 1 }
    const t = lengths[i] ? (along - before) / lengths[i] : 0
    const [a, b] = [path[i], path[i + 1]]
    const [dx, dy] = [(b[0] - a[0]) / (lengths[i] || 1), (b[1] - a[1]) / (lengths[i] || 1)]
    const out = Math.abs(Math.sin((k / 5) * Math.PI)) * height * turn
    result.push([a[0] + (b[0] - a[0]) * t + dy * out, a[1] + (b[1] - a[1]) * t - dx * out])
  }
  return result
}

// A tube along a path. It is open where it starts, and round at the end.
const tube = (path, widths) => {
  const middle = curve(path, false)
  const sides = middle.map((p, i) => {
    const [a, b] = [middle[Math.max(0, i - 1)], middle[Math.min(middle.length - 1, i + 1)]]
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const t = (i / (middle.length - 1)) * (widths.length - 1)
    const k = Math.min(widths.length - 2, Math.floor(t))
    const half = widths[k] + (widths[k + 1] - widths[k]) * (t - k)
    return { p, n: [(-(b[1] - a[1]) / length), (b[0] - a[0]) / length], half }
  })
  const { p, n, half } = sides[sides.length - 1]
  const cap = [30, 60, 90, 120, 150].map((angle) => {
    const [c, s] = [Math.cos((angle * Math.PI) / 180) * half, Math.sin((angle * Math.PI) / 180) * half]
    return [p[0] + n[0] * c + n[1] * s, p[1] + n[1] * c - n[0] * s]
  })
  return [
    ...sides.map(({ p, n, half }) => [p[0] + n[0] * half, p[1] + n[1] * half]),
    ...cap,
    ...sides.reverse().map(({ p, n, half }) => [p[0] - n[0] * half, p[1] - n[1] * half])
  ]
}

export const TOON_POSES = ['sit', 'side', 'stand', 'run', 'lie', 'nap', 'bow', 'upright']
// Dogs with something on their minds: from the side, from the front, and looking back
export const SQUATS = ['squat', 'squatfront', 'squatback']
const CLOTHES = [RED_INK, BLUE_INK, GREEN, SUN, SKY]
// Rows of flat colour touch, or nearly
const FLAT = 0.3

// `toon` comes from toonFrom. `size` is the height of a middling dog, in mm.
export const createToon = (toon, x, y, size, { flip = false, pose = 'sit', wears, look = {}, seed = 1, plain = false } = {}) => {
  const random = createRandom(seed)
  const scale = (size * toon.size) / 100
  const { coat, mark, marks, legs } = toon
  const bushy = toon.hair !== 'smooth'
  const swims = pose === 'swim'
  const at = ([px, py]) => ({ x: x + (flip ? -px : px) * scale, y: y + py * scale })
  const lines = []
  const cover = (ring) => lines.push(makeLine([...ring, ring[0]].map(at), { layer: INK, fill: true, stroke: false }))
  const line = (points, layer = INK) => lines.push(makeLine(points.map(at), { layer }))
  // Flat colour, kept inside `within` if given
  const flat = (ring, ink, within) => {
    if (plain || ink === undefined) return
    const rows = fillRings([[...ring, ring[0]].map(at)], { gap: FLAT, inset: 0.12, grid: true })
    const clip = within && [...within, within[0]].map(at)
    for (const points of rows) {
      for (const piece of clip ? clipPoints(points, clip) : [points]) if (piece.length > 1) lines.push(makeLine(piece, { layer: ink }))
    }
  }
  // A closed shape with an outline. `open` leaves the outline off where it starts.
  const shape = (ring, { ink, open = false, edge = INK } = {}) => {
    cover(ring)
    flat(ring, ink)
    line(open ? ring : [...ring, ring[0]], edge)
  }
  const fur = (ring, options) => bushy ? fluff(ring, { bump: toon.hair === 'curly' ? 5 : 7.5, height: toon.hair === 'curly' ? 1.8 : 2.1, ...options }) : ring

  // Which colour goes where
  const pale = marks === 'bib' || marks === 'husky' || look.pale
  const legInk = marks === 'tan' ? mark : pale ? undefined : coat
  const saddled = marks === 'patch' || marks === 'saddle'
  const earInk = ['patch', 'spots', 'saddle', 'mask'].includes(marks) ? mark : coat

  const leg = (from, to, wide = 5) => {
    const ring = tube([from, [(from[0] + to[0]) / 2 + 0.5, (from[1] + to[1]) / 2], [to[0], to[1] - 3.4]], [wide + 1, wide * 0.82, wide * 0.8])
    shape(ring, { ink: legInk, open: true })
    paw(to[0] + 1.4, to[1])
    if (marks === 'spots' || look.freckles) for (let i = 1; i < 5; i += 1) dot(from[0] + (to[0] - from[0]) * i / 5 + (i % 2 ? 1.6 : -1.6), from[1] + (to[1] - from[1]) * i / 5, 0.8)
  }
  const paw = (px, py, wide = 6.2) => {
    shape(oval(px, py - 3, wide, 3.6), { ink: legInk })
    for (const u of [0.1, 0.55]) line([[px + wide * u, py - 2.6], [px + wide * u, py - 0.2]])
  }
  const dot = (px, py, radius, ink = mark ?? INK) => {
    const ring = oval(px, py, radius)
    line([...ring, ring[0]], ink)
    if (radius > 1.3) flat(ring, ink)
  }
  const tail = (from, up = 1) => {
    if (toon.tail === 'stub') return shape(fur(tube([from, [from[0] - 5, from[1] - 4 * up]], [4, 3]).reverse(), { closed: false }), { ink: earInk, open: true })
    const path = {
      long: [from, [from[0] - 12, from[1] - 4 * up], [from[0] - 20, from[1] - 20 * up]],
      plume: [from, [from[0] - 11, from[1] - 6 * up], [from[0] - 17, from[1] - 22 * up]],
      curl: [from, [from[0] - 9, from[1] - 9], [from[0] - 6, from[1] - 20], [from[0] + 5, from[1] - 18]]
    }[toon.tail]
    const ring = tube(path, toon.tail === 'long' ? [4, 3, 1.6] : [4, 7, 5])
    shape(toon.tail === 'long' ? ring : fur(ring.reverse(), { closed: false }), { ink: marks === 'patch' || marks === 'spots' ? undefined : coat, open: true })
  }
  const spots = (ring, places) => places.forEach(([px, py, r]) => flat(oval(px, py, r, r * 0.8), mark, ring))
  const trunk = (points, { saddle, bib, open } = {}) => {
    const ring = fur(curve(points))
    cover(ring)
    if (look.shirt === undefined) {
      flat(ring, coat)
      if (saddle && saddled) {
        cover(curve(saddle))
        flat(curve(saddle), mark, ring)
      }
      if (bib && (pale || marks === 'tan')) cover(fluff(curve(bib), { bump: 6, height: 1.6 }))
      if (marks === 'spots') spots(ring, points.map(([px, py], i) => [px * 0.62, py * 0.85 - 4, 2.2 + (i % 3) * 1.3]))
    } else {
      const [top, bottom] = [Math.min(...points.map((p) => p[1])), Math.max(...points.map((p) => p[1]))]
      for (let v = top; v < bottom; v += 9) flat([[-60, v], [60, v], [60, v + 4.5], [-60, v + 4.5]], look.shirt, ring)
    }
    // The saddle's cover may have wiped part of the edge, so the outline comes last
    line(open ? ring : [...ring, ring[0]])
  }

  const face = []
  const head = (hx, hy, turn = 0) => {
    const h = (points) => points.map(([px, py]) => [hx + px, hy + py])
    const o = (px, py, rx, ry, from, to) => h(oval(px, py, rx, ry, from, to))
    const long = ['borzoi', 'greyhound/italian', 'whippet', 'saluki', 'hound/afghan', 'rough/collie', 'deerhound/scottish', 'doberman'].includes(toon.breed)
    const short = ['pug', 'bulldog/french', 'bulldog/english', 'boxer', 'pekinese', 'shihtzu', 'spaniel/japanese'].includes(toon.breed)
    const wide = long ? 0.84 : 1
    const drop = long ? 4 : short ? -2 : 0

    // The collar sits under the chin, so it goes first
    if (look.collar !== undefined && !swims) {
      const band = h(curve([[-12, 12], [0, 18], [12, 12], [13, 17], [0, 24], [-13, 17]]))
      shape(band, { ink: look.collar })
      face.push(at([hx + turn, hy + 21]))
      shape(o(1, 25, 2.6, 2.6), { ink: SUN })
    }
    if (look.bandana !== undefined && !swims) shape(h([[-14, 12], [0, 18], [14, 12], [3, 33]]), { ink: look.bandana })

    const ears = {
      prick: [[5, -14], [13, -33], [19, -7]],
      bat: [[4, -14], [9, -31], [17, -36], [22, -24], [18, -5]],
      fold: [[5, -16], [13, -23], [22, -19], [23, -7], [17, -11]],
      flop: [[8, -16], [16, -18], [22, -8], [25, 5], [20, 11], [15, 4], [14, -6]],
      long: [[8, -15], [16, -17], [22, -5], [27, 12], [23, 23], [16, 18], [14, 0]]
    }[toon.ears]
    const upright = toon.ears === 'prick' || toon.ears === 'bat'
    const drawEars = () => {
      for (const side of [-1, 1]) {
        const ring = ears.map(([px, py]) => [px * side * wide, py])
        const smooth = toon.ears === 'prick' || toon.ears === 'fold' ? h(ring) : fur(h(curve(ring)), { bump: 6 })
        shape(smooth, { ink: earInk })
        if (upright) line(h(ears.slice(0, -1).map(([px, py]) => [(px * 0.75 + 3.6) * side * wide, py * 0.8 - 2]).slice(-2).concat([[12.5 * side * wide, -12]])))
      }
    }
    if (upright) drawEars()

    const skull = curve([[0, -19], [11, -17], [18, -8], [18, 4], [12, 13], [0, 17], [-12, 13], [-18, 4], [-18, -8], [-11, -17]].map(([px, py]) => [px * wide, py]))
    const skullRing = fur(h(skull), { bump: 7, height: 1.6 })
    cover(skullRing)
    flat(skullRing, coat)
    const eyes = [-1, 1].map((side) => [turn * 0.6 + side * 7.2 * wide, -4])
    if (marks === 'patch') {
      // Colour over the eyes, with a white stripe between that widens at the muzzle
      const gap = look.blaze ?? 2.6
      for (const side of [-1, 1]) {
        flat(h(curve([[gap, -24], [22, -24], [24, 6], [13, 9], [7.5, 4], [gap + 1, -3]].map(([px, py]) => [px * side + turn * 0.6, py]))), mark, skullRing)
      }
    }
    if (marks === 'bib' || marks === 'husky') {
      const stripe = marks === 'husky' ? [[0, -8], [12, -9], [15, 2], [11, 16], [-11, 16], [-15, 2], [-12, -9]] : [[0, -20], [2.6, -8], [5, 0], [13, 6], [10, 18], [-10, 18], [-13, 6], [-5, 0], [-2.6, -8]]
      cover(h(curve(stripe.map(([px, py]) => [px + turn * 0.6, py * 0.93]))))
    }
    if (marks === 'spots') spots(skullRing, [[hx - 10, hy - 9, 4], [hx + 9, hy - 13, 2.6], [hx + 14, hy, 2], [hx - 13, hy + 5, 1.8]])
    line([...skullRing, skullRing[0]])

    // Muzzle
    const my = 8 + drop
    const muzzle = [[0, -7 - drop], [7, -5], [12, 1], [9, 7], [0, 8.5], [-9, 7], [-12, 1], [-7, -5]].map(([px, py]) => [px * wide + turn, my + py])
    const beard = toon.hair === 'shaggy'
    const muzzleRing = beard ? fluff(h(curve(muzzle.map(([px, py]) => [px, py * 1.08 + 1]))), { bump: 5.5, height: 2.2 }) : h(curve(muzzle))
    cover(muzzleRing)
    if (!plain) {
      const muzzleInk = marks === 'mask' || toon.breed === 'pug' ? undefined : marks === 'tan' ? mark : undefined
      flat(muzzleRing, muzzleInk)
    }
    // Only its lower edge has a line, so the snout grows out of the face
    line(muzzleRing.filter(([, py]) => py > hy + my - 1).sort((a, b) => Math.atan2(a[1] - hy - my + 3, a[0] - hx - turn) - Math.atan2(b[1] - hy - my + 3, b[0] - hx - turn)))

    // Mouth
    const mouth = look.mouth ?? 'smile'
    const [nx, ny] = [turn * 1.25, my - 4.5]
    const lip = ny + 6
    if (mouth === 'open' || mouth === 'tongue') {
      shape(h(curve([[nx - 6.5, lip], [nx, lip + 1.6], [nx + 6.5, lip], [nx + 5, lip + 7], [nx, lip + 10], [nx - 5, lip + 7]])))
      const low = mouth === 'tongue' ? 15 : 9
      shape(h(curve([[nx - 3.4, lip + 4], [nx, lip + 3], [nx + 3.4, lip + 4], [nx + 3.6, lip + low - 3], [nx, lip + low], [nx - 3.6, lip + low - 3]])), { ink: RED_INK })
    }
    line(h(curve([[nx - 7.5, lip - 2.4], [nx - 4, lip + 0.8], [nx, lip - 1], [nx + 4, lip + 0.8], [nx + 7.5, lip - 2.4]], false)))
    line(h([[nx, ny + 2], [nx, lip - 1]]))
    if (look.freckles) for (const [px, py] of [[-7, 0], [-9, 3], [-5.4, 3.4], [7, 0], [9, 3], [5.4, 3.4]]) dot(hx + nx + px, hy + ny + py, 0.55)
    // Nose
    const nose = o(nx, ny, 4.6, 3.3)
    shape(nose)
    flat(nose, INK)

    // Eyes
    const mood = look.eyes ?? 'wide'
    if (mood === 'strain') {
      // Screwed up tight
      for (const [i, [ex, ey]] of eyes.entries()) {
        const m = i ? 1 : -1
        cover(o(ex, ey, 4, 3.6))
        line(h([[ex + 3.2 * m, ey - 3], [ex - 2.6 * m, ey], [ex + 3.2 * m, ey + 3]]))
      }
    } else if (mood === 'happy' || mood === 'asleep') {
      for (const [ex, ey] of eyes) {
        cover(o(ex, ey, 4, 3.6))
        const bend = mood === 'happy' ? -1 : 1
        line(h(curve([[ex - 3.4, ey + 1.2 * -bend], [ex, ey + 2 * bend], [ex + 3.4, ey + 1.2 * -bend]], false)))
      }
    } else if (wears !== 'sunglasses') {
      const gaze = look.gaze ?? 0
      for (const [ex, ey] of eyes) {
        shape(o(ex, ey, 3.7, 4.5))
        const pupil = o(ex + gaze, ey + 0.8, 2, 2.6)
        flat(pupil, INK)
        line([...pupil, pupil[0]])
      }
    }
    if (beard) {
      // Bushy eyebrows
      for (const [ex, ey] of eyes) shape(fluff(o(ex, ey - 5.5, 4.4, 2), { bump: 4, height: 1 }), { ink: coat })
    } else if (look.brows) {
      for (const [i, [ex, ey]] of eyes.entries()) line(h([[ex - 2.6, ey - 7 - (i ? 1 : 0)], [ex + 2.6, ey - 7 - (i ? 0 : 1)]]), coat === INK ? GREY : INK)
    }
    if (!upright) drawEars()
    if (toon.hair === 'curly' && toon.breed.startsWith('poodle')) shape(fluff(o(0, -19, 13, 8), { bump: 5, height: 2 }), { ink: coat })

    if (wears && !plain) {
      const add = (points, { ink, gap, closed = false, stroke = true }) => {
        const ring = closed ? [...points, points[0]] : points
        lines.push(makeLine(ring, { layer: INK, fill: closed, stroke }))
        if (ink !== undefined) for (const rows of fillRings([ring], { gap: FLAT, inset: 0.1, grid: true })) lines.push(makeLine(rows, { layer: ink }))
      }
      const spotsAt = h(eyes).map(at)
      accessory(wears, { mid: { x: (spotsAt[0].x + spotsAt[1].x) / 2, y: spotsAt[0].y }, up: { x: 0, y: -1 }, unit: 13 * scale, eyes: flip ? spotsAt.reverse() : spotsAt }, add)
    }
    if (look.sweat && !plain) shape(h(curve([[24, -25], [27, -19], [24, -16], [21, -19]])), { ink: SKY })
    face.push(...h([...eyes, [nx, ny], [nx, lip + 5], [-15, -8], [15, -8]]).map(at))
  }

  // Something to hold
  const thing = (hx, hy) => {
    if (look.holds === 'icecream') {
      shape([[hx - 3.5, hy - 6], [hx + 3.5, hy - 6], [hx, hy + 7]], { ink: SAND })
      shape(fluff(oval(hx, hy - 10, 5.5, 5.5), { bump: 5, height: 1.2 }), { ink: look.flavour })
    }
    if (look.holds === 'ball') {
      shape(oval(hx + 1, hy - 7, 8.5, 8.5))
      for (const [from, to, ink] of [[0, 60, RED_INK], [120, 180, SUN], [240, 300, BLUE_INK]]) {
        const slice = [[hx + 1, hy - 7], ...oval(hx + 1, hy - 7, 8.5, 8.5, from, to)]
        flat(slice, ink)
        line([...slice, slice[0]])
      }
    }
    if (look.holds === 'flag') {
      line([[hx, hy + 8], [hx, hy - 30]])
      shape([[hx, hy - 30], [hx + 17, hy - 24.5], [hx, hy - 19]], { ink: look.flavour })
    }
  }

  // What it leaves behind: a swirl in three turns, with a curl on top
  const pile = (px, py, k = 1) => {
    if (!look.poop) return
    for (const [u, v, rx, ry] of [[0, -3, 9.5, 3.4], [0.6, -7.4, 6.8, 3], [-0.2, -11.2, 4.4, 2.5]]) shape(oval(px + u * k, py + v * k, rx * k, ry * k), { ink: BROWN })
    shape([[-3, -12.6], [-1.6, -15.4], [1.4, -18.4], [1.6, -15.4], [2.8, -12.4]].map(([u, v]) => [px + u * k, py + v * k]), { ink: BROWN })
  }
  // The smell of it
  const steam = (px, py) => {
    if (!look.poop || plain) return
    for (const u of [-3.4, 3.4]) line(curve([0, 1, 2, 3, 4].map((i) => [px + u + (i % 2 ? 1.6 : -1.6), py - i * 4]), false), GREY)
  }

  // The poses
  const L = legs
  if (!plain && !swims) {
    const half = { stand: 36, run: 30, lie: 40, nap: 42, bow: 36, squat: 34 }[pose] ?? 26
    line([[-half, 0.6], [half + 6, 0.6]], look.ground ?? SAND)
    line([[-half + 8, 2.6], [half - 2, 2.6]], look.ground ?? SAND)
  }
  if (pose === 'sit') {
    tail([-15, -7])
    for (const side of [-1, 1]) paw(side * 17, 0, 8)
    trunk([[0, -62], [10, -55], [14, -38], [20, -14], [17, -2], [0, -0.5], [-17, -2], [-20, -14], [-14, -38], [-10, -55]],
      { saddle: [[-9, -62], [-5, -40], [-9, -18], [-26, -8], [-26, -40]], bib: [[0, -62], [9, -50], [6, -30], [0, -24], [-6, -30], [-9, -50]] })
    leg([-6.5, -32], [-7.5, 0])
    leg([6.5, -32], [6.5, 0])
    head(0, -70, 2)
  }
  if (pose === 'side') {
    tail([-21, -7])
    leg([16, -36], [20, 0], 4.6)
    trunk([[8, -62], [18, -50], [20, -34], [14, -16], [6, -2], [-18, -1], [-26, -10], [-24, -28], [-10, -50]],
      { saddle: [[2, -66], [6, -46], [-2, -30], [-10, -14], [-32, -8], [-32, -40]], bib: [[14, -62], [26, -46], [22, -26], [14, -34], [10, -50]] })
    line(curve([[-13, -26], [0, -24], [6, -13], [2, -4]], false))
    paw(3, 0, 9)
    leg([9, -34], [11, 0])
    head(12, -70, 4)
  }
  if (pose === 'stand' || pose === 'run') {
    const lift = pose === 'run' ? 9 : 0
    const b = -(L + 13 + lift)
    tail([-29, b - 4])
    if (pose === 'run') {
      leg([20, b + 3], [40, b + L * 0.7 + 9], 4.6)
      leg([-22, b + 3], [-38, b + L * 0.7 + 10], 4.6)
    } else {
      leg([15, b + 4], [17, -1.5], 4.6)
      leg([-14, b + 4], [-15, -1.5], 4.6)
    }
    trunk([[-29, b - 7], [-12, b - 11], [10, b - 10], [24, b - 14], [33, b - 6], [28, b + 8], [8, b + 10], [-14, b + 8], [-27, b + 9], [-33, b + 1]],
      { saddle: [[-24, b - 16], [10, b - 16], [13, b - 3], [0, b + 4], [-12, b], [-22, b + 3], [-30, b - 6]], bib: [[22, b - 16], [38, b - 10], [32, b + 11], [22, b + 10], [20, b - 4]] })
    if (pose === 'run') {
      leg([26, b + 4], [48, b + L * 0.5 + 6])
      leg([-26, b + 3], [-47, b + L * 0.5 + 9])
    } else {
      leg([25, b + 4], [26, 0])
      leg([-25, b + 4], [-25, 0])
    }
    head(33, b - 23, 4)
  }
  if (pose === 'lie' || pose === 'nap') {
    if (look.towel !== undefined) {
      const mat = [[-46, -5], [44, -5], [50, 4], [-52, 4]]
      cover(mat)
      for (let u = -44; u < 40; u += 16) flat([[u, -5], [u + 8, -5], [u + 8.6, 4], [u - 0.6, 4]], look.towel, mat)
      line([...mat, mat[0]])
    }
    tail([-32, -8], 0.6)
    leg([14, -8], [42, -1.5], 4.6)
    trunk([[-34, -3], [-37, -14], [-24, -27], [-4, -25], [16, -29], [27, -18], [24, -2], [-6, -1]],
      { saddle: [[-34, -32], [8, -34], [6, -20], [-4, -12], [-16, -17], [-30, -14]], bib: [[18, -34], [32, -22], [27, 0], [16, -4], [14, -20]] })
    line(curve([[-26, -20], [-13, -18], [-9, -8], [-14, -2]], false))
    paw(-10, 0, 9)
    leg([10, -6], [36, 0.5])
    if (pose === 'nap') head(30, -18, 3)
    else head(20, -42, 4)
  }
  if (pose === 'bow') {
    tail([-27, -46], 1.2)
    leg([-17, -34], [-15, -1.5], 4.8)
    leg([18, -10], [44, -2], 4.6)
    trunk([[-32, -40], [-23, -52], [-7, -44], [12, -34], [26, -20], [23, -5], [8, -6], [-10, -24], [-26, -27]],
      { saddle: [[-30, -56], [0, -50], [6, -34], [-6, -30], [-18, -40]], bib: [[18, -30], [32, -18], [24, 0], [12, -4], [14, -18]] })
    leg([-25, -34], [-25, 0], 5.4)
    leg([13, -9], [38, 0.5])
    head(25, -33, 4)
  }
  if (pose === 'upright') {
    tail([-10, -22])
    leg([-7, -22], [-9, 0], 5.6)
    leg([7, -22], [8, 0], 5.6)
    trunk([[0, -72], [10, -66], [14, -48], [16, -30], [10, -18], [0, -15], [-10, -18], [-16, -30], [-14, -48], [-10, -66]],
      { saddle: [[-10, -76], [-6, -50], [-8, -28], [-24, -18], [-24, -60]], bib: [[0, -72], [9, -58], [9, -34], [0, -24], [-9, -34], [-9, -58]] })
    const arm = (path) => {
      shape(tube(path, [5, 4.2, 4.4]), { ink: look.shirt ?? legInk, open: true })
    }
    arm([[-10, -58], [-20, -50], [-23, -40]])
    if (look.holds) thing(29, -62)
    arm([[10, -58], [20, -52], [27, look.holds ? -58 : -70]])
    head(0, -82, 2)
  }
  if (pose === 'squat') {
    // Back arched, rump down, tail out of the way
    const b = -(L * 0.55 + 12)
    pile(-29, 0.5)
    steam(-42, -8)
    tail([-26, b], 1.4)
    leg([14, b + 2], [15, -1.5], 4.6)
    leg([-8, b + 11], [2, -1.5], 4.6)
    trunk([[-31, b + 6], [-28, b - 7], [-16, b - 22], [2, b - 30], [19, b - 23], [27, b - 9], [22, b + 5], [9, b - 1], [-2, b + 3], [-12, b + 12], [-26, b + 13]],
      { saddle: [[-25, b - 5], [-14, b - 19], [2, b - 26], [12, b - 22], [13, b - 12], [2, b - 8], [-8, b - 2], [-18, b + 1]], bib: [[18, b - 26], [32, b - 16], [27, b + 7], [18, b + 5], [16, b - 8]] })
    // The thigh, folded forwards, and the shin back under it
    leg([-9, b + 11], [-10, 0], 5)
    const thigh = curve([[-25, b + 6], [-18, b - 1], [-7, b], [1, b + 7], [-2, b + 13], [-13, b + 15], [-22, b + 13]])
    cover(thigh)
    flat(thigh, marks === 'patch' || marks === 'saddle' ? coat : legInk)
    line([...thigh.slice(4), thigh[0]])
    leg([22, b + 1], [25, 0])
    head(27, b - 32, 4)
  }
  if (pose === 'squatfront') {
    pile(0, -1, 0.85)
    tail([-13, -30], 1.2)
    for (const side of [-1, 1]) paw(side * 21 - (side < 0 ? 2 : 0), 0, 7.4)
    trunk([[0, -66], [10, -60], [15, -44], [24, -28], [25, -14], [15, -9], [0, -17], [-15, -9], [-25, -14], [-24, -28], [-15, -44], [-10, -60]],
      { saddle: [[-9, -58], [-5, -46], [-9, -30], [-18, -15], [-23, -18], [-22, -28], [-14, -44]], bib: [[0, -66], [9, -54], [6, -36], [0, -29], [-6, -36], [-9, -54]] })
    for (const side of [-1, 1]) line(curve([[side * 13, -28], [side * 20, -25], [side * 22, -15]], false))
    leg([-9.5, -38], [-12.5, 0])
    leg([9.5, -38], [11.5, 0])
    head(0, -74, 2)
  }
  if (pose === 'squatback') {
    // Seen from behind, looking back at whoever is watching
    for (const side of [-1, 1]) leg([side * 9, -30], [side * 8, -5], 4.4)
    trunk([[0, -60], [12, -55], [18, -40], [25, -26], [22, -13], [10, -11], [0, -13], [-10, -11], [-22, -13], [-25, -26], [-18, -40], [-12, -55]],
      { saddle: [[-9, -56], [9, -56], [15, -42], [4, -32], [-10, -34], [-15, -42]] })
    for (const side of [-1, 1]) {
      leg([side * 17, -17], [side * 18 - 1, 0], 5.4)
      line(curve([[side * 7, -34], [side * 3, -24], [side * 5, -14]], false))
    }
    pile(0, 1.5, 0.95)
    steam(33, -6)
    tail([-2, -31], 1.1)
    head(9, -72, 6)
  }
  if (swims) {
    trunk([[0, -20], [14, -14], [16, 6], [0, 10], [-16, 6], [-14, -14]])
    if (look.ring !== undefined) {
      const ring = oval(0, -1, 30, 9)
      cover(ring)
      for (let i = 0; i < 8; i += 2) flat([[0, -1], ...oval(0, -1, 40, 14, i * 45 + 10, i * 45 + 55)], look.ring, ring)
      const hole = oval(0, -4, 19, 4.5)
      line([...ring, ring[0]])
      shape(hole)
      trunk([[0, -20], [13, -14], [14, -4], [0, -1], [-14, -4], [-13, -14]])
    }
    head(0, -26, 2)
  }

  let drawn = plain ? [] : removeHidden(lines)
  let covers = lines.filter((item) => item.fill).map((item) => item.points)
  if (swims) {
    // Nothing shows below the water
    const water = y + 5 * scale
    drawn = drawn.flatMap((item) => {
      const pieces = [[]]
      for (const p of item.points) p.y < water ? pieces[pieces.length - 1].push(p) : pieces.push([])
      return pieces.filter((points) => points.length > 1).map((points) => ({ ...item, points }))
    })
    covers = covers.map((ring) => ring.map((p) => ({ x: p.x, y: Math.min(p.y, water) })))
    for (const [half, drop] of [[36, 5], [46, 9], [28, 13]]) {
      drawn.push(makeLine(Array.from({ length: 17 }, (_, i) => at([-half + (half * i) / 8, drop + Math.sin(i * 1.5 + random()) * 1.6])), { layer: BLUE_INK }))
    }
  }
  return { x, y, lines: drawn, covers, box: boxOf([...drawn, ...covers.map((points) => ({ points }))]), face, dog: toon, look }
}

const pickFrom = (random, list) => list[Math.floor(random() * list.length)]

// How William looks, whatever he is doing
export const WILLIAM_LOOK = { collar: RED_INK, freckles: true, mouth: 'tongue', eyes: 'wide', blaze: 2.6 }

// Give a dog something to do and something to wear. A black and white dog never gets a red
// collar or freckles: only William has those.
export const dressToon = (random, toon, { dressUp = true, swims = false } = {}) => {
  const double = [toon.coat, toon.mark].includes(INK) && !['solid', 'saddle'].includes(toon.marks)
  const colours = double ? CLOTHES.filter((ink) => ink !== RED_INK) : CLOTHES
  const pose = swims ? 'swim' : pickFrom(random, ['sit', 'sit', 'side', 'side', 'stand', 'stand', 'run', 'run', 'lie', 'nap', 'bow', 'upright', 'upright'])
  const look = {
    eyes: pose === 'nap' ? 'asleep' : pickFrom(random, ['wide', 'wide', 'wide', 'happy']),
    mouth: pose === 'nap' ? 'smile' : pickFrom(random, ['smile', 'smile', 'open', 'tongue']),
    gaze: pickFrom(random, [-1.2, 0, 0, 1.2]),
    brows: random() < 0.25,
    flavour: pickFrom(random, [RED_INK, SKY, GREEN, SUN])
  }
  const neck = random()
  if (neck < 0.3) look.collar = pickFrom(random, colours)
  else if (neck < 0.42) look.bandana = pickFrom(random, colours)
  if (pose === 'lie' || pose === 'nap') look.towel = pickFrom(random, CLOTHES)
  if (pose === 'upright') look.holds = pickFrom(random, ['icecream', 'ball', 'flag', undefined])
  if (swims && random() < 0.6) look.ring = pickFrom(random, CLOTHES)
  let wears
  if (dressUp) {
    if ((pose === 'upright' || pose === 'sit') && random() < 0.35) look.shirt = pickFrom(random, [RED_INK, RED_INK, BLUE_INK, GREEN])
    const roll = random()
    wears = roll < 0.12 ? 'sunglasses' : roll < 0.3 ? pickFrom(random, ['straw', 'party', 'cap']) : undefined
    if (wears === 'sunglasses') look.eyes = 'wide'
  }
  return { pose, look, wears }
}

// The same dog, caught short. Hats, collars and shirts stay on
export const squatToon = (random, toon, { dressUp = true } = {}) => {
  const { look, wears } = dressToon(random, toon, { dressUp })
  const eyes = wears === 'sunglasses' ? 'wide' : pickFrom(random, ['strain', 'strain', 'wide', 'wide', 'wide', 'happy'])
  return {
    pose: pickFrom(random, ['squat', 'squat', 'squat', ...SQUATS]),
    look: { ...look, eyes, mouth: eyes === 'strain' ? 'smile' : look.mouth === 'open' ? 'smile' : look.mouth, brows: random() < 0.6, sweat: eyes === 'strain' && random() < 0.6, poop: true, ground: GREEN },
    wears
  }
}
