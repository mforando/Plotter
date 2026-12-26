import { pointInPolygon } from './clip.js'
import { boundsOf, distance, makeLine, rect } from './lines.js'
import { resample, smooth, stipple } from './effects.js'
import { blockAngle, hatchRings } from './map.js'

// Reads a tone map made by tools/portrait.js and lays it over an area of the page.
// tone(point) gives 0 (leave blank) to 1 (as dark as possible).
export const createPortrait = (portrait, { x, y, width, flip = false }) => {
  const bytes = Uint8Array.from(atob(portrait.tones), (c) => c.charCodeAt(0))
  const height = (width * portrait.height) / portrait.width
  const at = (column, row) => bytes[row * portrait.width + column] / 255
  const across = (n) => (flip ? 1 - n : n)
  const place = ([u, v]) => ({ x: x + across(u) * width, y: y + v * height })
  const face = (portrait.face ?? []).map(place)
  const shirt = (portrait.shirt ?? []).map(place)
  // Round off each pair of hair guides, point for point, so they can be blended
  const hair = (portrait.hair ?? []).map((pair) =>
    smooth(pair.map((guide) => makeLine(guide.map(place))), { times: 3 }).map(({ points }) => points))
  const hairAreas = (portrait.hair ?? []).map(([from, to]) => {
    const area = [...from, ...[...to].reverse()].map(place)
    return { area, ...boundsOf(area) }
  })
  return {
    height,
    hair,
    inHair: (p) => hairAreas.some(({ area, minX, minY, maxX, maxY }) =>
      p.x > minX && p.x < maxX && p.y > minY && p.y < maxY && pointInPolygon(p, area)),
    // Is a point on the face? Used to keep place names off it.
    onFace: (p) => face.length > 2 && pointInPolygon(p, face),
    tone: (p) => {
      const u = across((p.x - x) / width) * (portrait.width - 1)
      const v = ((p.y - y) / height) * (portrait.height - 1)
      if (!(u >= 0 && v >= 0 && u < portrait.width - 1 && v < portrait.height - 1)) return 0
      const [i, j] = [Math.floor(u), Math.floor(v)]
      const [s, t] = [u - i, v - j]
      return (at(i, j) * (1 - s) + at(i + 1, j) * s) * (1 - t) + (at(i, j + 1) * (1 - s) + at(i + 1, j + 1) * s) * t
    },
    inShirt: (p) => shirt.length > 2 && pointInPolygon(p, shirt),
    // Areas to leave as bare paper, as closed shapes
    light: (portrait.light ?? []).map((area) => [...area, area[0]].map(place)),
    // Ovals to shade with dots: how much of the shading here should be dots, 0 to 1
    dotted: (p) => {
      const [u, v] = [across((p.x - x) / width), (p.y - y) / height]
      let nearest = Infinity
      for (const [cx, cy, rx, ry] of portrait.stipple ?? []) nearest = Math.min(nearest, ((u - cx) / rx) ** 2 + ((v - cy) / ry) ** 2)
      return Math.min(1, Math.max(0, (1.25 - Math.sqrt(nearest)) / 0.5))
    },
    dottedArea: () => {
      if (!portrait.stipple?.length) return null
      const { minX, minY, maxX, maxY } = boundsOf(portrait.stipple.flatMap(([cx, cy, rx, ry]) =>
        [[cx - rx * 1.25, cy - ry * 1.25], [cx + rx * 1.25, cy + ry * 1.25]].map(place)))
      return rect(minX, minY, maxX - minX, maxY - minY).points
    },
    outline: (layer = 0) => portrait.outline.length < 3 ? [] : smooth([makeLine(
      [...portrait.outline, portrait.outline[0]].map(place), { layer }
    )], { times: 3 }),
    // Extra pen lines, such as glasses and strands of hair
    strokes: (layer = 0) => smooth((portrait.strokes ?? []).map((stroke) => makeLine(stroke.map(place), { layer })), { times: 2 })
  }
}

// Keep the parts of a line where the tone is darker than a limit
const keepDark = (from, to, tone, limit, layer, lines) => {
  const length = Math.hypot(to.x - from.x, to.y - from.y)
  const steps = Math.max(1, Math.ceil(length / 0.5))
  const at = (i) => ({ x: from.x + ((to.x - from.x) * i) / steps, y: from.y + ((to.y - from.y) * i) / steps })
  let start = null
  for (let i = 0; i <= steps; i += 1) {
    const dark = tone(at(i)) > limit
    if (dark && start === null) start = i
    if (start !== null && (!dark || i === steps)) {
      const end = dark ? i : i - 1
      if (((end - start) * length) / steps > 0.6) lines.push(makeLine([at(start), at(end)], { layer }))
      start = null
    }
  }
}

// Neighbouring hatch lines stop at slightly different tones, in this order, so
// shading fades out gradually and not in hard steps
const STAGGER = [0, 4, 2, 6, 1, 5, 3, 7]
// Each pass goes on top of the last: along the block, across it, then diagonally
const PASSES = [0, 90, 45, 135]

// The heart of it. Every street block is hatched on its own, in line with its own
// streets, and gets more passes where the portrait is darker. Streets stay empty,
// so the map holds the drawing together, except in the very darkest parts.
//
// `inks` hatches in several colours, lightest first: { layer, turn, from, to } gives each
// one a pen, a direction in degrees, and the tones at which its lines start and are complete.
export const hatchPortrait = (blocks, tone, {
  frame, gap = 0.8, penWidth = 0.3, layer = 0, lightest = 0.06, streetTone = 0.8, edgeTone = 0.4, followStreets = true, inks
}) => {
  const lines = []
  // Each pass covers the same share of whatever paper is still showing, so later
  // passes add less. This is how dark the drawing looks after a number of passes.
  const share = Math.min(0.8, penWidth / gap)
  const darkness = (passes) => 1 - (1 - share) ** passes
  const shade = (rings, angle, passes, from) => {
    passes.forEach((turn, pass) => {
      for (const segment of hatchRings(rings, { gap, angle: angle + turn })) {
        const order = STAGGER[((segment.line % 8) + 8) % 8] / 8
        const limit = darkness(pass) + (darkness(pass + 1) - darkness(pass)) * order
        keepDark(segment.from, segment.to, tone, Math.max(from, limit), layer, lines)
      }
    })
  }
  if (inks) {
    // Colours build up like a print: each ink has its own direction and covers its own range of tones
    for (const { rings } of blocks) {
      const along = blockAngle(rings[0])
      for (const ink of inks) {
        for (const segment of hatchRings(rings, { gap, angle: along + ink.turn })) {
          const order = STAGGER[((segment.line % 8) + 8) % 8] / 8
          keepDark(segment.from, segment.to, tone, ink.from + (ink.to - ink.from) * order, ink.layer, lines)
        }
      }
    }
    return lines
  }
  for (const { rings } of blocks) {
    shade(rings, followStreets ? blockAngle(rings[0]) : 45, PASSES, lightest)
    // Darken the kerb, which turns streets into brow lines and folds
    for (const ring of rings) {
      for (let i = 1; i < ring.length; i += 1) keepDark(ring[i - 1], ring[i], tone, edgeTone, layer, lines)
    }
  }
  if (streetTone < 1) {
    // Page outline plus every block outline leaves only what is between them
    const page = rect(frame.x, frame.y, frame.width, frame.height).points
    shade([page, ...blocks.flatMap((block) => block.rings)], 30, [0, 60, 120], streetTone)
  }
  return lines
}

// Share the shading between hatching and dots. Around the eyes, nose and lips it goes
// to dots, which can follow small curves. Darker spots keep some hatching
// underneath, because dots alone cannot get that dark. `amount` is 0 (no dots) to 1.
// Returns the tone left for hatchPortrait(), and the dots.
export const stipplePortrait = (portrait, random, { amount = 1, gap = 0.45, dot = 0.1, layer = 0 } = {}) => {
  const share = (p) => amount * portrait.dotted(p)
  const area = portrait.dottedArea()
  return {
    tone: (p) => {
      const tone = portrait.tone(p)
      const dark = Math.min(1, Math.max(0, (tone - 0.45) / 0.35))
      return tone * (1 - share(p) * (1 - dark))
    },
    dots: area && amount > 0
      ? stipple(area, random, { gap, dot, layer, effort: 5, shade: (p) => {
        // Dots cover less paper than lines, so use more of them. Leave highlights empty.
        const shade = share(p) && portrait.tone(p) * share(p) * 1.5
        return shade > 0.08 ? shade : 0
      } })
      : []
  }
}

// Crosshatch hair along its own flow. The first pass runs with the locks, bending from
// one guide line to the other. Darker hair gets strokes that slant across them, first
// one way and then the other. Use a tone of 0 in hatchPortrait() where inHair() is true.
export const hatchHair = (portrait, { gap = 0.6, amount = 1, layer = 0 } = {}) => {
  const lines = []
  if (!(amount > 0)) return lines
  const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
  const tone = (p) => portrait.tone(p) * amount

  // Keep the parts of a curve that are dark enough
  const keep = (points, limit, open = () => true) => {
    let run = []
    const finish = () => {
      const length = run.reduce((sum, p, i) => sum + (i ? distance(run[i - 1], p) : 0), 0)
      // Short strokes look the same straight, and a pen draws those more cleanly
      if (length > 0.8) lines.push(makeLine(length < 8 ? [run[0], run[run.length - 1]] : run, { layer }))
      run = []
    }
    for (const [i, p] of points.entries()) {
      if (tone(p) > limit && open(i)) run.push(p)
      else finish()
    }
    finish()
  }

  for (const [from, to] of portrait.hair) {
    const [outer, inner] = [from, to].map((points) => resample([makeLine(points)], 0.1)[0].points)
    const steps = Math.ceil(Math.max(outer.length, inner.length) / 8)
    const at = (points, t) => points[Math.round(Math.min(1, Math.max(0, t)) * (points.length - 1))]
    const widths = Array.from({ length: steps + 1 }, (_, i) => distance(at(outer, i / steps), at(inner, i / steps)))
    const count = Math.ceil(Math.max(...widths) / gap)
    for (let n = 0; n <= count; n += 1) {
      const points = widths.map((_, i) => mix(at(outer, i / steps), at(inner, i / steps), n / count))
      // Where the lock narrows, leave out every second line, then more, so it does not clog
      const fits = (i) => n % 2 ** Math.max(0, Math.ceil(Math.log2((gap * 0.75 * count) / widths[i]))) === 0
      keep(points, 0.05 + (STAGGER[n % 8] / 8) * 0.38, fits)
    }

    const long = outer.length * 0.1
    const strokes = Math.ceil(long / gap)
    for (const [slant, darkest] of [[1, 0.34], [-1, 0.56]]) {
      for (let n = -strokes; n <= strokes * 2; n += 1) {
        const parts = 24
        const points = []
        for (let i = 0; i <= parts; i += 1) {
          const t = n / strokes + (slant * (i / parts) * Math.max(...widths) * 0.7) / long
          if (t >= 0 && t <= 1) points.push(mix(at(outer, t), at(inner, t), i / parts))
        }
        keep(points, darkest + (STAGGER[((n % 8) + 8) % 8] / 8) * 0.22)
      }
    }
  }
  return lines
}
