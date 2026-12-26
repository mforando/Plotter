import { circle, makeLine } from './lines.js'
import { hatchRings } from './map.js'
import { removeHidden } from './hidden.js'
import { BEACH_PENS, INK, RED_INK, SAND, SKY, SUN, BLUE_INK, boxOf } from './beach.js'

// Draws the dogs traced by tools/trace_dogs.py. Each is an outline, patches of fur colour
// and a few dark details, all from a photo, plus the place of the eyes and nose. Those are
// drawn fresh, because at this size a traced eye is only a speck.

const PEN = Object.fromEntries(BEACH_PENS.map(({ name }, i) => [name.toLowerCase(), i]))
PEN.tan = SAND
// How far apart the strokes are for pale, middling and dark fur, in mm
const FUR_GAPS = [0, 1.3, 0.75, 0.45]

const HATS = ['straw', 'party', 'cap']

// Hats and sunglasses. `mid` is between the eyes, `up` points to the top of the head, and
// `unit` is about half the width of the face.
export const accessory = (kind, { mid, up, unit, eyes }, add) => {
  const right = { x: -up.y, y: up.x }
  // u is along the eyes, v is towards the top of the head
  const at = (u, v) => ({ x: mid.x + (right.x * u + up.x * v) * unit, y: mid.y + (right.y * u + up.y * v) * unit })
  const arch = (w, h, v, from = 0, to = Math.PI) => Array.from({ length: 13 }, (_, i) => {
    const angle = from + ((to - from) * i) / 12
    return at(Math.cos(angle) * w, v + Math.sin(angle) * h)
  })
  if (kind === 'sunglasses') {
    const r = Math.max(0.8, unit * 0.36)
    for (const eye of eyes) {
      // A pale rim, so they show up on black fur
      add(circle(eye.x, eye.y, r + 0.55, { segment: 0.3 }).points, { closed: true, stroke: false })
      add(circle(eye.x, eye.y, r, { segment: 0.3 }).points, { ink: INK, gap: 0.27, closed: true })
    }
    add([eyes[0], eyes[1]], {})
  }
  if (kind === 'straw') {
    add(arch(1.75, 0.38, 0.95, 0, Math.PI * 2), { ink: SUN, gap: 0.5, closed: true })
    add(arch(0.95, 1, 1), { ink: SUN, gap: 0.5, closed: true })
    add([at(-0.93, 1.05), at(0.93, 1.05), at(0.88, 1.35), at(-0.88, 1.35)], { ink: RED_INK, gap: 0.4, closed: true })
  }
  if (kind === 'party') {
    add([at(-0.75, 0.75), at(0.75, 0.75), at(0, 2.7)], { ink: SKY, gap: 0.5, closed: true })
    const tip = at(0, 2.75)
    add(circle(tip.x, tip.y, Math.max(0.5, unit * 0.2), { segment: 0.3 }).points, { ink: RED_INK, gap: 0.35, closed: true })
  }
  if (kind === 'cap') {
    add([at(0.6, 0.75), at(2, 0.55), at(1.9, 0.8), at(0.7, 1.05)], { ink: BLUE_INK, gap: 0.4, closed: true })
    add(arch(1, 0.85, 0.8), { ink: BLUE_INK, gap: 0.5, closed: true })
  }
}

// `plain` gives only the shape and the place of the face, which is quick.
// `size` is how many mm the longest side takes. x, y is where the feet are.
export const createDog = (dog, x, y, size, { flip = false, wears, waterline = 0, angle = 55, plain = false } = {}) => {
  const scale = size / 720
  const at = (px, py) => ({ x: x + (flip ? dog.w / 2 - px : px - dog.w / 2) * scale, y: y + (py - dog.h * (1 - waterline)) * scale })
  const pointsOf = (flat) => Array.from({ length: flat.length / 2 }, (_, i) => at(flat[i * 2], flat[i * 2 + 1]))
  const ringOf = (flat) => {
    const points = pointsOf(flat)
    return [...points, points[0]]
  }
  const face = [...(dog.eyes ?? []), ...(dog.nose ? [dog.nose] : [])].map(([px, py]) => at(px, py))
  if (plain) return { x, y, covers: [ringOf(dog.outline[0])], box: boxOf([{ points: ringOf(dog.outline[0]) }]), face }
  const lines = []
  // Closed shapes hide what is under them, then get their colour
  const add = (points, { ink, gap, closed = false, stroke = true }) => {
    const ring = closed ? [...points, points[0]] : points
    lines.push(makeLine(ring, { layer: INK, fill: closed, stroke }))
    if (ink !== undefined) for (const { from, to } of hatchRings([ring], { gap, angle })) lines.push(makeLine([from, to], { layer: ink }))
  }

  // A little shade on the sand
  if (!waterline) {
    for (let i = 0; i < 4; i += 1) {
      const half = dog.w * scale * (0.46 - i * 0.07)
      lines.push(makeLine([{ x: x - half + i, y: y - 0.5 + i * 0.55 }, { x: x + half, y: y - 0.5 + i * 0.55 }], { layer: SAND }))
    }
  }
  const outline = dog.outline.map(ringOf)
  outline.forEach((ring, i) => lines.push(makeLine(ring, { layer: INK, fill: i === 0 })))
  for (const [pen, shade, ...patches] of dog.tones) {
    for (const { from, to } of hatchRings(patches.map(ringOf), { gap: FUR_GAPS[shade], angle })) {
      lines.push(makeLine([from, to], { layer: PEN[pen] }))
    }
  }
  for (const { from, to } of hatchRings(dog.ink.map(ringOf), { gap: 0.3, angle: 20 })) lines.push(makeLine([from, to], { layer: INK }))
  for (const flat of [...dog.ink.map((ring) => [...ring, ring[0], ring[1]]), ...dog.lines]) lines.push(makeLine(pointsOf(flat), { layer: INK }))

  // Parts painted by hand, such as William's smile and collar
  for (const [pen, shade, flat] of dog.paint ?? []) add(pointsOf(flat), { ink: PEN[pen], gap: FUR_GAPS[shade] * 0.8, closed: true })

  // The face
  const eyes = (dog.eyes ?? []).map(([px, py]) => at(px, py))
  const nose = dog.nose && at(...dog.nose)
  if (eyes.length && nose) {
    const mid = { x: eyes.reduce((sum, p) => sum + p.x, 0) / eyes.length, y: eyes.reduce((sum, p) => sum + p.y, 0) / eyes.length }
    const reach = Math.hypot(nose.x - mid.x, nose.y - mid.y) || 1
    const spread = eyes.length > 1 ? Math.hypot(eyes[1].x - eyes[0].x, eyes[1].y - eyes[0].y) : reach * 0.9
    const unit = Math.max(spread * 0.75, reach * 0.55)
    // Straight up the face, from the nose to between the eyes
    const up = eyes.length > 1 ? { x: (mid.x - nose.x) / reach, y: (mid.y - nose.y) / reach } : { x: 0, y: -1 }
    const dot = (p, radius, ink) => add(circle(p.x, p.y, radius, { segment: 0.25 }).points.slice(0, -1), { ink, gap: 0.25, closed: true })
    const noseSize = Math.min(1.15, Math.max(0.5, unit * 0.28))
    const eyeSize = Math.min(1.1, Math.max(0.5, unit * 0.26))
    if (wears !== 'sunglasses') {
      for (const eye of eyes) {
        dot(eye, eyeSize)
        dot({ x: eye.x + (nose.x - mid.x) / reach * eyeSize * 0.25, y: eye.y + eyeSize * 0.15 }, eyeSize * 0.5, INK)
      }
    }
    dot(nose, noseSize, INK)
    // A smile, for dogs that face us
    if (eyes.length > 1 && spread > reach * 0.5 && !dog.paint) {
      const side = { x: -up.y, y: up.x }
      const mouth = (u, v) => ({ x: nose.x + (side.x * u - up.x * v) * noseSize, y: nose.y + (side.y * u - up.y * v) * noseSize })
      add([mouth(-1.7, 1.5), mouth(-1.3, 2.1), mouth(-0.6, 2.2), mouth(0, 1.7), mouth(0.6, 2.2), mouth(1.3, 2.1), mouth(1.7, 1.5)], {})
      add([mouth(0, 1), mouth(0, 1.7)], {})
    }
    if (wears) accessory(wears, { mid, up, unit, eyes }, add)
  }

  let drawn = removeHidden(lines)
  let covers = lines.filter((line) => line.fill).map((line) => line.points)
  if (waterline) {
    // Swimming: nothing shows below the water
    drawn = drawn.flatMap((line) => {
      const pieces = [[]]
      for (const p of line.points) p.y < y ? pieces[pieces.length - 1].push(p) : pieces.push([])
      return pieces.filter((points) => points.length > 1).map((points) => ({ ...line, points }))
    })
    covers = covers.map((ring) => ring.map((p) => ({ x: p.x, y: Math.min(p.y, y) })))
    for (const [grow, drop] of [[0.5, 0], [0.62, 1.1], [0.4, 2.1]]) {
      const half = dog.w * scale * grow
      drawn.push(makeLine(Array.from({ length: 13 }, (_, i) => ({ x: x - half + (half * i) / 6, y: y + drop + Math.sin(i * 1.6) * 0.4 })), { layer: BLUE_INK }))
    }
  }
  return { x, y, lines: drawn, covers, box: boxOf([...drawn, ...covers.map((points) => ({ points }))]), face, dog }
}

export const pickHat = (random, dog) => {
  if (dog.eyes?.length !== 2) return undefined
  const roll = random()
  return roll < 0.14 ? 'sunglasses' : roll < 0.38 ? HATS[Math.floor(random() * HATS.length)] : undefined
}
