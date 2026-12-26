import{u as o,j as e,M as r,S as a}from"./iframe-ZtFDN4C4.js";import"./preload-helper-Dp1pzeXC.js";const i=`import { clipLines, pointInPolygon } from './clip.js'
import { dash } from './effects.js'
import { boundsOf, circle, makeLine } from './lines.js'

// Turns map data (made by tools/fetch-map.js) into lines, pens and labels.

const toPoints = (flat, place) => {
  const points = []
  for (let i = 0; i < flat.length; i += 2) points.push(place({ x: flat[i], y: flat[i + 1] }))
  return points
}

// Centre the map on the page, as large as the margin allows
export const fitMap = (map, page, margin = 16) => {
  const scale = Math.min((page.width - margin * 2) / map.width, (page.height - margin * 2) / map.height)
  const x = (page.width - map.width * scale) / 2
  const y = (page.height - map.height * scale) / 2
  return {
    scale,
    frame: { x, y, width: map.width * scale, height: map.height * scale },
    place: (p) => ({ x: x + p.x * scale, y: y + p.y * scale })
  }
}

// The street blocks, as closed shapes. The first ring is the outside, and any
// others are holes.
export const mapBlocks = (map, fit) => map.blocks.map(({ kind, rings }) => ({
  kind,
  rings: rings.map((ring) => {
    const points = toPoints(ring, fit.place)
    return [...points, points[0]]
  })
}))

// Roads and water with a small margin, as closed shapes. Give these to cutOut() to keep
// a drawing off them.
export const mapKeepOut = (map, fit) => (map.keepOut ?? []).map((ring) => toPoints(ring, fit.place))

// Hatch a shape that may have holes. Returns pairs of points, each with the
// number of the hatch line it is on, counted from the corner of the page.
export const hatchRings = (rings, { gap = 1, angle = 0 } = {}) => {
  if (!(gap > 0)) throw new Error('hatch gap must be greater than 0')
  const cos = Math.cos((angle * Math.PI) / 180)
  const sin = Math.sin((angle * Math.PI) / 180)
  // Turn the shape so that hatch lines are level, and note where edges cross them
  const crossings = new Map()
  for (const ring of rings) {
    for (let i = 1; i < ring.length; i += 1) {
      const a = { x: ring[i - 1].x * cos + ring[i - 1].y * sin, y: ring[i - 1].y * cos - ring[i - 1].x * sin }
      const b = { x: ring[i].x * cos + ring[i].y * sin, y: ring[i].y * cos - ring[i].x * sin }
      const [top, bottom] = a.y < b.y ? [a, b] : [b, a]
      for (let line = Math.ceil(top.y / gap); line * gap < bottom.y; line += 1) {
        const x = top.x + ((bottom.x - top.x) * (line * gap - top.y)) / (bottom.y - top.y)
        if (!crossings.has(line)) crossings.set(line, [])
        crossings.get(line).push(x)
      }
    }
  }
  const back = (x, y) => ({ x: x * cos - y * sin, y: y * cos + x * sin })
  const segments = []
  for (const [line, xs] of crossings) {
    xs.sort((a, b) => a - b)
    for (let i = 1; i < xs.length; i += 2) {
      if (xs[i] - xs[i - 1] > 0.05) segments.push({ line, from: back(xs[i - 1], line * gap), to: back(xs[i], line * gap) })
    }
  }
  return segments
}

// The direction a block runs in: whichever way most of its edge goes, in degrees
export const blockAngle = (ring) => {
  const totals = new Map()
  for (let i = 1; i < ring.length; i += 1) {
    const dx = ring[i].x - ring[i - 1].x
    const dy = ring[i].y - ring[i - 1].y
    const angle = ((Math.atan2(dy, dx) * 180) / Math.PI + 180) % 180
    const bin = Math.round(angle / 10) % 18
    const total = totals.get(bin) ?? { length: 0, sum: 0 }
    const length = Math.hypot(dx, dy)
    // 179 and 1 are nearly the same direction, so keep them on the same side
    total.sum += (bin === 0 && angle > 90 ? angle - 180 : angle) * length
    total.length += length
    totals.set(bin, total)
  }
  const best = [...totals.values()].reduce((a, b) => (b.length > a.length ? b : a), { length: 0, sum: 0 })
  return best.length ? best.sum / best.length : 0
}

// One pen per colour in the original map style. Pen names list the style layers
// that use the colour, so nothing about where it came from is lost.
const collectPens = (width) => {
  const pens = []
  const penOf = new Map()
  return {
    pens,
    layerFor: ({ id, color }) => {
      if (!penOf.has(color)) {
        penOf.set(color, pens.length)
        pens.push({ name: id, color, width })
      } else if (!pens[penOf.get(color)].name.split(', ').includes(id)) {
        pens[penOf.get(color)].name += \`, \${id}\`
      }
      return penOf.get(color)
    }
  }
}

// Pens cannot fill, so water and open land become light hatching
const AREA_HATCH = {
  water_areas: { gap: 1.1, angle: 0 },
  landuse_areas: { gap: 1.3, angle: 45 },
  amenity_areas: { gap: 1.6, angle: 135 }
}

// Stronger inks for the same things: one colour for all land, one for water, and so on.
// The first match is used. Fewer colours than the original style, so fewer pens too.
const STRONG_INKS = [
  [/water|stream|river|canal/, 'Water', '#1f93a8'],
  [/landuse|nature_reserve/, 'Woods and parks', '#6f9a58'],
  [/buildings/, 'Buildings', '#4a443f'],
  [/motorway|trunk/, 'Main roads', '#cf4430'],
  [/primary/, 'Second roads', '#e58a2b'],
  [/rail/, 'Railways', '#4a443f'],
  [/admin/, 'Township lines', '#8d6a9f'],
  [/road|street|footway|track/, 'Roads', '#8a5a34']
]
const LAND = { id: 'Land', color: '#e2bf85' }

// \`colors\` is 'original' for the exact colours of the map style, or 'strong'.
// \`land\` is the gap in mm between the lines that colour all land alike (0 for bare paper).
// \`greens\` shows woods and parks.
export const drawMap = (map, fit, { penWidth = 0.3, buildings = true, fills = true, greens = true, colors = 'original', land = 0 } = {}) => {
  const { pens, layerFor: penFor } = collectPens(penWidth)
  const layerFor = (group) => {
    const [, id, color] = (colors === 'strong' && STRONG_INKS.find(([match]) => match.test(group.id))) || [null, group.id, group.color]
    return penFor({ id, color })
  }
  const lines = []
  const line = (flat, layer) => lines.push(makeLine(toPoints(flat, fit.place), { layer }))

  if (land > 0) {
    const layer = penFor(LAND)
    for (const { kind, rings } of mapBlocks(map, fit)) {
      if (kind !== 'land') continue
      for (const { from, to } of hatchRings(rings, { gap: land, angle: 45 })) lines.push(makeLine([from, to], { layer }))
    }
  }
  for (const area of map.areas) {
    const hatching = AREA_HATCH[area.kind]
    if (area.kind === 'buildings' && buildings) {
      const layer = layerFor(area)
      for (const ring of area.rings) line([...ring, ring[0], ring[1]], layer)
    }
    // The palest land colour covers whole districts. Leave that as paper.
    if (!greens && area.kind === 'landuse_areas') continue
    if (!fills || !hatching || area.id === 'landuse_areas_z12_generalized_land_use') continue
    const rings = area.rings.map((ring) => toPoints([...ring, ring[0], ring[1]], fit.place))
    const segments = hatchRings(rings, hatching)
    // A sliver can fall between two hatch lines. Do not ask for a pen that draws nothing.
    if (!segments.length && !area.edges.length) continue
    const layer = layerFor(area)
    for (const path of area.edges) line(path, layer)
    for (const { from, to } of segments) lines.push(makeLine([from, to], { layer }))
  }
  for (const group of map.roads) {
    const layer = group.paths.length ? layerFor(group) : 0
    for (const path of group.paths) line(path, layer)
  }
  for (const group of map.lines) {
    if (group.id === 'barriers') continue
    const layer = layerFor(group)
    for (const path of group.paths) {
      const points = toPoints(path, fit.place)
      lines.push(...(group.dashed ? dashed(points, layer) : [makeLine(points, { layer })]))
      if (group.rail) lines.push(...sleepers(points, layer))
    }
  }
  return { lines, pens }
}

// Walk along a path and call back at regular steps
const walk = (points, step, visit) => {
  let next = step / 2
  for (let i = 1; i < points.length; i += 1) {
    const [a, b] = [points[i - 1], points[i]]
    const length = Math.hypot(b.x - a.x, b.y - a.y)
    const along = { x: (b.x - a.x) / length, y: (b.y - a.y) / length }
    for (; next < length; next += step) visit({ x: a.x + along.x * next, y: a.y + along.y * next }, along)
    next -= length
  }
}
// Dashes bend round corners, so they never leave the path
const dashed = (points, layer) => dash([makeLine(points, { layer })], { on: 0.8, off: 0.6 })
// The little cross marks on old railway lines
const sleepers = (points, layer) => {
  const result = []
  walk(points, 2.2, (p, along) => result.push(makeLine([
    { x: p.x - along.y * 0.6, y: p.y + along.x * 0.6 }, { x: p.x + along.y * 0.6, y: p.y - along.x * 0.6 }
  ], { layer })))
  return result
}

// ---- Labels

const cornersOf = ({ x, y, angle, width, height }) => {
  const cos = Math.cos((angle * Math.PI) / 180)
  const sin = Math.sin((angle * Math.PI) / 180)
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => ({
    x: x + (i * width * cos) / 2 - (j * height * sin) / 2,
    y: y + (i * width * sin) / 2 + (j * height * cos) / 2
  }))
}
// Two tilted boxes are apart if a line can be drawn between them
const boxesTouch = (a, b) => [a, b].every((box) => [0, 1].every((side) => {
  const axis = { x: box[side + 1].x - box[side].x, y: box[side + 1].y - box[side].y }
  const range = (corners) => corners.map((p) => p.x * axis.x + p.y * axis.y)
  const [first, second] = [range(a), range(b)]
  return Math.max(...first) >= Math.min(...second) && Math.max(...second) >= Math.min(...first)
}))

const KINDS = ['place', 'water', 'poi', 'road']

// Clear the lines from behind labels
export const clearBoxes = (lines, boxes) => {
  const areas = boxes.map((box) => ({ box, ...boundsOf(box) }))
  return lines.flatMap((line) => {
    const own = boundsOf(line.points)
    let pieces = [line]
    for (const area of areas) {
      if (area.minX > own.maxX || area.maxX < own.minX || area.minY > own.maxY || area.maxY < own.minY) continue
      pieces = clipLines(pieces, area.box, 'outside')
    }
    return pieces
  })
}

// Choose which labels fit without overlapping. \`avoid\` is given a point and
// the label, and says if that spot must stay clear, such as the dark parts of a face. Returns text labels, a small dot
// for each point of interest, and the box around each label for clearing space.
// \`styles\` changes one kind of label, such as { poi: { size: 1.4, color: '#6b3f17' } }.
export const placeLabels = (map, fit, { kinds = KINDS, size = 1, styles = {}, layer = 0, avoid = () => false } = {}) => {
  const labels = []
  const markers = []
  const boxes = []
  const { frame } = fit
  for (const kind of KINDS.filter((k) => kinds.includes(k))) {
    const { size: larger = 1, color } = styles[kind] ?? {}
    // Bigger text first, then shorter names, because more of those fit
    const waiting = map.labels.filter((label) => label.kind === kind)
      .sort((a, b) => b.size - a.size || a.text.length - b.text.length)
    const used = new Set()
    for (const label of waiting) {
      // Some names come from two map layers, such as a river and its banks
      if (used.has(label.text)) continue
      const height = label.size * size * larger * fit.scale
      const at = fit.place(label)
      const marked = kind === 'poi'
      // A dot must not cover a name that is already there
      if (marked && boxes.some((other) => pointInPolygon(at, other))) continue
      const width = label.text.length * height * 0.52 + 0.6
      // Landmarks can go below, above, right or left of their dot
      const [down, along] = [height * 0.95, width / 2 + height * 0.4]
      const spots = marked ? [[0, down], [0, -down], [along, 0], [-along, 0]] : [[0, 0]]
      const choice = spots.map(([dx, dy]) => {
        const centre = { x: at.x + dx, y: at.y + dy }
        return { centre, box: cornersOf({ ...centre, angle: label.angle, width, height: height * 1.1 }) }
      }).find(({ centre, box }) => box.every((p) => p.x > frame.x + 1 && p.y > frame.y + 1 &&
        p.x < frame.x + frame.width - 1 && p.y < frame.y + frame.height - 1) &&
        ![centre, at, ...box].some((p) => avoid(p, label)) && !boxes.some((other) => boxesTouch(box, other)))
      if (!choice) continue
      const { centre, box } = choice
      boxes.push(box)
      used.add(label.text)
      if (marked) markers.push(circle(at.x, at.y, 0.35 * size * larger, { layer }))
      labels.push({ ...centre, text: label.text, kind, angle: label.angle, size: height, color: color ?? label.color, italic: label.italic || kind === 'water' })
    }
  }
  return { labels, markers, boxes: boxes.map((box) => [...box, box[0]]) }
}
`,l=`import { pointInPolygon } from './clip.js'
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
// \`inks\` hatches in several colours, lightest first: { layer, turn, from, to } gives each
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
// underneath, because dots alone cannot get that dark. \`amount\` is 0 (no dots) to 1.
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
`,p=`// Turns OpenHistoricalMap data into plottable map data.
//
//   npm run map -- --name=london-1895 --lat=51.5115 --lon=-0.119 --year=1895 --scale=9000
//
// For places OpenHistoricalMap has not reached yet, use today's OpenStreetMap data,
// drawn in the same vintage style. --roads widens the roads, which helps at small scales:
//
//   npm run map -- --source=osm --name=hereford-township --lat=40.4472 --lon=-75.5828 --scale=35000 --roads=3
//
// 1. Downloads map tiles that cover the paper.
// 2. Keeps only what existed in the chosen year.
// 3. Runs the "OpenHistoricalMap Historical" style (CC0) to find out which style
//    layer draws each feature, and in which colour and width.
// 4. Works out the street blocks: the land left over between the roads.
// 5. Saves everything in millimetres to src/assets/maps. Labels stay as words.
import { readFileSync, writeFileSync } from 'node:fs'
import { VectorTile } from '@mapbox/vector-tile'
import { featureFilter, latest, normalizePropertyExpression } from '@maplibre/maplibre-gl-style-spec'
import ClipperLib from 'clipper-lib'
import Pbf from 'pbf'
import { lineLength, optimise } from '../src/lib/index.js'
import { fetchOsm } from './osm.js'

const settings = {
  name: 'london-1895', lat: 51.5115, lon: -0.119, year: 1895, scale: 9000, width: 265, height: 388, roads: 1, source: 'ohm'
}
for (const flag of process.argv.slice(2)) {
  const [, key, value] = flag.match(/^--(\\w+)=(.+)$/) ?? []
  if (!(key in settings) || (typeof settings[key] === 'number' && !Number.isFinite(Number(value)))) {
    console.error(\`Did not understand "\${flag}". Settings: \${Object.keys(settings).join(', ')}\`)
    process.exit(1)
  }
  settings[key] = typeof settings[key] === 'number' ? Number(value) : value
}
const { name, lat, lon, year, scale, width, height, roads: roadScale, source } = settings
const fromOsm = source === 'osm'
if (!fromOsm && source !== 'ohm') {
  console.error('The source is either ohm (OpenHistoricalMap) or osm (OpenStreetMap).')
  process.exit(1)
}
if (!/^[a-z0-9-]+$/.test(name)) {
  console.error('Names use lower case letters, numbers and dashes.')
  process.exit(1)
}

const ZOOM = 15
const LABEL_ZOOM = 16.5
const style = JSON.parse(readFileSync(new URL('./styles/ohm-historical.json', import.meta.url)))

// ---- Where the paper sits on the map

const count = 2 ** ZOOM
const tileMetres = (40075016.686 * Math.cos((lat * Math.PI) / 180)) / count
const tileSize = (tileMetres / scale) * 1000 // one tile, in mm on paper
const pixel = tileSize / 512 // one style pixel, in mm on paper
const centreX = ((lon + 180) / 360) * count
const centreY = ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * count
const originX = centreX - width / 2 / tileSize
const originY = centreY - height / 2 / tileSize

const tiles = []
for (let x = Math.floor(originX); x <= Math.floor(originX + width / tileSize); x += 1) {
  for (let y = Math.floor(originY); y <= Math.floor(originY + height / tileSize); y += 1) tiles.push({ x, y })
}
if (!fromOsm && tiles.length > 60) {
  console.error(\`That needs \${tiles.length} tiles, which is a lot to ask of a volunteer server. Use a smaller scale number.\`)
  process.exit(1)
}

const download = async ({ x, y }) => {
  const url = \`https://vtiles.openhistoricalmap.org/maps/ohm/\${ZOOM}/\${x}/\${y}.pbf\`
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(40000) })
      if (!response.ok) throw new Error(\`HTTP \${response.status}\`)
      return { x, y, tile: new VectorTile(new Pbf(new Uint8Array(await response.arrayBuffer()))) }
    } catch (error) {
      if (attempt === 3) throw new Error(\`Could not download \${url}: \${error.message}\`)
    }
  }
}
const loaded = []
if (fromOsm) {
  console.log('Downloading OpenStreetMap data...')
  const across = (longitude) => ((longitude + 180) / 360) * count
  const down = (latitude) => ((1 - Math.asinh(Math.tan((latitude * Math.PI) / 180)) / Math.PI) / 2) * count
  const latitudeOf = (y) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / count))) * 180) / Math.PI
  const longitudeOf = (x) => (x / count) * 360 - 180
  const [wide, tall] = [width / tileSize, height / tileSize]
  const layers = await fetchOsm({
    south: latitudeOf(originY + tall), west: longitudeOf(originX), north: latitudeOf(originY), east: longitudeOf(originX + wide)
  }, name)
  // Present it as one big tile that covers the paper
  const tile = {
    layers: Object.fromEntries(Object.entries(layers).map(([key, features]) => [key, {
      extent: 1,
      length: features.length,
      feature: (i) => ({
        type: features[i].type,
        properties: features[i].properties,
        loadGeometry: () => features[i].rings.map((ring) => ring.map((p) => ({ x: across(p.lon) - originX, y: down(p.lat) - originY })))
      })
    }]))
  }
  loaded.push({ x: originX, y: originY, wide, tall, tile })
} else {
  console.log(\`Downloading \${tiles.length} tiles...\`)
  for (let i = 0; i < tiles.length; i += 4) loaded.push(...await Promise.all(tiles.slice(i, i + 4).map(download)))
}

// ---- Shapes. Clipper works in whole numbers, so mm are multiplied by 1000.

const { Clipper, ClipperOffset, PolyTree, Paths, PolyType, ClipType, PolyFillType, JoinType, EndType } = ClipperLib
const UP = 1000
const windowPath = [[0, 0], [width, 0], [width, height], [0, height]].map(([x, y]) => ({ X: x * UP, Y: y * UP }))

const combine = (type, subject, clip, open = false) => {
  const clipper = new Clipper()
  clipper.AddPaths(subject, PolyType.ptSubject, !open)
  if (clip.length) clipper.AddPaths(clip, PolyType.ptClip, true)
  const tree = new PolyTree()
  clipper.Execute(type, tree, PolyFillType.pftNonZero, PolyFillType.pftNonZero)
  return open ? Clipper.OpenPathsFromPolyTree(tree) : tree
}
const toPaths = (tree) => Clipper.PolyTreeToPaths(tree)
const unionOf = (paths) => toPaths(combine(ClipType.ctUnion, paths, []))
const subtract = (paths, clip) => toPaths(combine(ClipType.ctDifference, paths, clip))
const crop = (paths) => toPaths(combine(ClipType.ctIntersection, paths, [windowPath]))
const cropOpen = (paths) => combine(ClipType.ctIntersection, paths, [windowPath], true)
const cutOpen = (paths, clip) => combine(ClipType.ctDifference, paths, clip, true)
const widen = (paths, radius) => {
  const offset = new ClipperOffset(2, 0.02 * UP)
  offset.AddPaths(paths, JoinType.jtRound, EndType.etOpenRound)
  const result = new Paths()
  offset.Execute(result, radius * UP)
  return result
}
const closeLoop = (path) => [...path, path[0]]
const round = (n) => Math.round(n * 100) / 100
const flat = (path) => path.flatMap((p) => [round(p.X / UP), round(p.Y / UP)])
const simplify = (paths) => Clipper.CleanPolygons(paths, 0.03 * UP).filter((path) => path.length > 2)

// ---- Reading the style

const PROPERTIES = { ...latest.paint_line, ...latest.paint_fill, ...latest.paint_symbol, ...latest.layout_symbol }
const evaluate = (value, key, zoom, feature) => {
  if (value === undefined) return PROPERTIES[key].default
  return normalizePropertyExpression(value, key, PROPERTIES[key]).evaluate({ zoom }, feature, {})
}
// Colours come back as fractions, multiplied by how see-through they are
const toHex = ({ r, g, b, a }) =>
  '#' + [r, g, b].map((n) => Math.round((a ? n / a : 0) * 255).toString(16).padStart(2, '0')).join('')
const brightness = (hex) =>
  [0.3, 0.59, 0.11].reduce((sum, share, i) => sum + share * parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16), 0)

const TYPES = { fill: 3, line: 2 }
const visible = (layer, zoom) => layer.layout?.visibility !== 'none' &&
  zoom >= (layer.minzoom ?? 0) && zoom < (layer.maxzoom ?? 24)
const styleLayers = style.layers.filter((layer) => layer.source === 'ohm').map((layer) => ({
  ...layer, matches: layer.filter ? featureFilter(layer.filter, \`\${layer.id}.filter\`).filter : () => true
}))

const existed = ({ start_decdate: start, end_decdate: end }) =>
  (start === undefined || start <= year + 1) && (end === undefined || end >= year)

// Every feature of one tile layer that existed that year, in paper positions
const cache = new Map()
const featuresOf = (sourceLayer) => {
  if (!cache.has(sourceLayer)) {
    cache.set(sourceLayer, loaded.flatMap(({ x, y, wide = 1, tall = 1, tile }) => {
      const layer = tile.layers[sourceLayer]
      if (!layer) return []
      const place = (p) => ({
        X: Math.round((x + p.x / layer.extent - originX) * tileSize * UP),
        Y: Math.round((y + p.y / layer.extent - originY) * tileSize * UP)
      })
      // Tiles overlap a little. Trim lines to their own tile so none is drawn twice.
      const corner = (dx, dy) => place({ x: dx * wide * layer.extent, y: dy * tall * layer.extent })
      const edge = [corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)]
      return Array.from({ length: layer.length }, (_, i) => layer.feature(i))
        .filter((feature) => existed(feature.properties))
        .map((feature) => ({
          type: feature.type,
          properties: feature.properties,
          edge,
          paths: feature.loadGeometry().map((ring) => ring.map(place))
        }))
    }))
  }
  return cache.get(sourceLayer)
}
const trimmed = ({ paths, edge }) =>
  combine(ClipType.ctIntersection, paths.filter((p) => p.length > 1), [edge], true)

// ---- Roads: find each road's style layers, then draw the two edges of the road

const roadGroups = new Map() // edge colour -> { id, paths by half width }
const thinGroups = new Map() // paths, railways, streams: one line down the middle
const addTo = (groups, key, make, width_, paths) => {
  if (!groups.has(key)) groups.set(key, { ...make, widths: new Map() })
  const { widths } = groups.get(key)
  widths.set(width_, [...(widths.get(width_) ?? []), ...paths])
}

const lineLayers = styleLayers.filter((layer) => layer.type === 'line' && visible(layer, ZOOM) &&
  ['transport_lines', 'water_lines', 'other_lines', 'natural_lines', ...(fromOsm ? ['land_ohm_lines'] : [])].includes(layer['source-layer']))
for (const sourceLayer of new Set(lineLayers.map((layer) => layer['source-layer']))) {
  const layers = lineLayers.filter((layer) => layer['source-layer'] === sourceLayer)
  for (const feature of featuresOf(sourceLayer)) {
    if (feature.type !== TYPES.line) continue
    const styles = layers.filter((layer) => layer.matches({ zoom: ZOOM }, feature)).map((layer) => ({
      id: layer.id,
      dashed: Boolean(layer.paint?.['line-dasharray']),
      color: toHex(evaluate(layer.paint?.['line-color'], 'line-color', ZOOM, feature)),
      width: evaluate(layer.paint?.['line-width'], 'line-width', ZOOM, feature) * pixel * (sourceLayer === 'transport_lines' ? roadScale : 1)
    }))
    if (!styles.length) continue
    const paths = trimmed(feature)
    // White-on-cream would vanish in ink, so take the darkest colour the style uses
    const ink = styles.reduce((a, b) => (brightness(b.color) < brightness(a.color) ? b : a))
    const rail = /rail|subway|tram|funicular/.test(ink.id)
    const widest = Math.max(...styles.map((s) => s.width))
    const isRoad = sourceLayer === 'transport_lines' && !rail && !styles.some((s) => s.dashed) && widest > 0.55
    if (isRoad) {
      addTo(roadGroups, ink.color, { id: ink.id, color: ink.color }, round(widest / 2), paths)
    } else {
      addTo(thinGroups, ink.id, { id: ink.id, color: ink.color, rail, dashed: ink.dashed && !rail }, 0, paths)
    }
  }
}

const roads = [...roadGroups.values()].map((group) => ({
  ...group,
  area: unionOf([...group.widths].flatMap(([half, paths]) => widen(paths, half))),
  // Slightly slimmer, so that where two roads meet the junction stays open
  inner: unionOf([...group.widths].flatMap(([half, paths]) => widen(paths, Math.max(0.1, half - 0.12))))
}))
const roadArea = unionOf(roads.flatMap((road) => road.area))

// ---- Areas: water, parks, buildings. The style draws later layers on top.

const areaLayers = styleLayers.filter((layer) => layer.type === 'fill' && visible(layer, ZOOM) &&
  !layer.paint?.['fill-pattern'] && layer['source-layer'] !== 'transport_areas')
const areas = []
for (const layer of areaLayers) {
  const byColor = new Map()
  for (const feature of featuresOf(layer['source-layer'])) {
    if (feature.type !== TYPES.fill || !layer.matches({ zoom: ZOOM }, feature)) continue
    const color = evaluate(layer.paint?.['fill-color'], 'fill-color', ZOOM, feature)
    if (color.a < 0.1) continue
    const key = toHex(color)
    byColor.set(key, [...(byColor.get(key) ?? []), ...feature.paths])
  }
  for (const [color, paths] of byColor) {
    areas.push({ id: layer.id, color, kind: layer['source-layer'], paths: crop(unionOf(paths)) })
  }
}
const waterArea = unionOf(areas.filter((area) => area.kind === 'water_areas').flatMap((area) => area.paths))
let covered = roadArea
for (const area of [...areas].reverse()) {
  const isWater = area.kind === 'water_areas'
  // Bridges cross water, but other areas stop at the kerb
  area.visible = simplify(subtract(area.paths, covered))
  area.edges = isWater ? cutOpen(cropOpen(area.paths.map(closeLoop)), roadArea) : []
  covered = unionOf([...covered, ...area.paths])
}

// ---- Blocks: the paper, minus roads and water

const readBlocks = (tree, kind) => {
  const blocks = []
  const visit = (node) => {
    for (const outer of node.Childs()) {
      const rings = simplify([outer.Contour(), ...outer.Childs().map((hole) => hole.Contour())])
      if (rings.length && Math.abs(Clipper.Area(rings[0])) > 0.8 * UP * UP) blocks.push({ kind, rings: rings.map(flat) })
      for (const hole of outer.Childs()) visit(hole)
    }
  }
  visit(tree)
  return blocks
}
const blocks = [
  ...readBlocks(combine(ClipType.ctDifference, [windowPath], [...roadArea, ...waterArea]), 'land'),
  ...readBlocks(combine(ClipType.ctDifference, waterArea, roadArea), 'water')
]

// ---- Keep-out zones: roads and water, plus a margin wide enough for the pen that
// draws them and the pen that stays away (two halves of 0.3mm, and a little air)

const MARGIN = 0.35
const grow = (paths) => {
  const offset = new ClipperOffset(2, 0.02 * UP)
  offset.AddPaths(paths, JoinType.jtRound, EndType.etClosedPolygon)
  const result = new Paths()
  offset.Execute(result, MARGIN * UP)
  return result
}
const isWaterOrRoad = (group) => !group.rail && /^(water_lines|roads)/.test(group.id)
const thinPaths = [...thinGroups.values()].filter(isWaterOrRoad).flatMap(({ widths }) => [...widths.values()].flat())
const keepOut = crop(unionOf([...grow(roadArea), ...grow(waterArea), ...grow(areas.filter((area) => /watercover/.test(area.id)).flatMap((area) => area.paths)), ...widen(thinPaths, MARGIN)]))

// ---- Labels

const LABEL_KINDS = {
  transport_lines: 'road', water_lines: 'water', water_areas_centroids: 'water', place_points_centroids: 'place'
}
const found = []
for (const layer of styleLayers) {
  const field = layer.layout?.['text-field']
  if (layer.type !== 'symbol' || !field || !visible(layer, LABEL_ZOOM)) continue
  for (const feature of featuresOf(layer['source-layer'])) {
    if (!layer.matches({ zoom: LABEL_ZOOM }, feature)) continue
    let text = String(evaluate(field, 'text-field', LABEL_ZOOM, feature))
      .replace(/\\{(\\w+)\\}/g, (_, property) => feature.properties[property] ?? '')
      .replace(/\\s+/g, ' ').trim()
    if (!text) continue
    if (evaluate(layer.layout['text-transform'], 'text-transform', LABEL_ZOOM, feature) === 'uppercase') text = text.toUpperCase()
    found.push({
      text,
      kind: LABEL_KINDS[layer['source-layer']] ?? 'poi',
      layer: layer.id,
      color: toHex(evaluate(layer.paint?.['text-color'], 'text-color', LABEL_ZOOM, feature)),
      italic: /italic/i.test(JSON.stringify(layer.layout['text-font'] ?? '')),
      size: evaluate(layer.layout['text-size'], 'text-size', LABEL_ZOOM, feature),
      feature
    })
  }
}

const labels = []
const roadPaths = new Map()
for (const { feature, ...label } of found) {
  if (feature.type === TYPES.line) {
    const key = \`\${label.kind}|\${label.text}\`
    if (!roadPaths.has(key)) roadPaths.set(key, { ...label, paths: [] })
    roadPaths.get(key).paths.push(...trimmed(feature))
  } else {
    const all = feature.paths.flat()
    const x = all.reduce((sum, p) => sum + p.X, 0) / all.length / UP
    const y = all.reduce((sum, p) => sum + p.Y, 0) / all.length / UP
    const known = labels.some((other) => other.text === label.text)
    if (!known && x > 0 && y > 0 && x < width && y < height) {
      labels.push({ ...label, size: round(label.size * 0.17), x: round(x), y: round(y), angle: 0 })
    }
  }
}
// A road name goes once, on its longest straight stretch, reading left to right
for (const { paths, ...label } of roadPaths.values()) {
  const lines = cropOpen(paths).map((path) => ({
    layer: 0, stroke: true, fill: false, points: path.map((p) => ({ x: p.X / UP, y: p.Y / UP }))
  }))
  if (!lines.length) continue
  const joined = optimise(lines, { join: 0.3 }).sort((a, b) => lineLength(b.points) - lineLength(a.points))[0].points
  const size = round(label.size * 0.13)
  const room = label.text.length * size * 0.55
  let best = null
  for (let i = 0; i < joined.length; i += 1) {
    for (let j = i + 1; j < joined.length; j += 1) {
      const [a, b] = [joined[i], joined[j]]
      const straight = Math.hypot(b.x - a.x, b.y - a.y)
      if (straight > (best?.straight ?? room) && lineLength(joined.slice(i, j + 1)) < straight * 1.01) best = { a, b, straight }
    }
  }
  if (!best) continue
  let angle = (Math.atan2(best.b.y - best.a.y, best.b.x - best.a.x) * 180) / Math.PI
  if (angle > 90 || angle <= -90) angle += angle > 0 ? -180 : 180
  labels.push({ ...label, size, x: round((best.a.x + best.b.x) / 2), y: round((best.a.y + best.b.y) / 2), angle: round(angle) })
}

// ---- Save

const land = style.layers.find((layer) => layer.id === 'land')
const data = {
  name,
  title: \`\${fromOsm ? 'Today' : year}, 1:\${scale}\`,
  credit: \`Map data: \${fromOsm ? '© OpenStreetMap contributors, ODbL' : 'OpenHistoricalMap contributors'}. Style: OpenHistoricalMap Historical, CC0.\`,
  settings,
  width,
  height,
  paper: toHex(evaluate(land.paint['fill-color'], 'fill-color', ZOOM, { type: 3, properties: {} })),
  areas: areas.filter((area) => area.visible.length).map(({ id, color, kind, visible: shapes, edges }) => ({
    id, color, kind, rings: shapes.map(flat), edges: edges.map(flat)
  })),
  roads: roads.filter((road) => road.area.length).map(({ id, color, area }, i) => ({
    id,
    color,
    paths: cutOpen(cropOpen(area.map(closeLoop)), roads.filter((_, j) => j !== i).flatMap((other) => other.inner)).map(flat)
  })),
  lines: [...thinGroups.values()].map(({ id, color, rail, dashed, widths }) => ({
    id, color, rail, dashed, paths: cropOpen([...widths.values()].flat()).map(flat)
  })).filter((group) => group.paths.length),
  blocks,
  keepOut: Clipper.CleanPolygons(keepOut, 0.01 * UP).filter((path) => path.length > 2).map(flat),
  labels
}
const file = new URL(\`../src/assets/maps/\${name}.js\`, import.meta.url)
writeFileSync(file, \`// Made by tools/fetch-map.js. \${data.credit}\\nexport default \${JSON.stringify(data)}\\n\`)
console.log(\`Saved src/assets/maps/\${name}.js\`)
console.log(\`\${data.areas.length} area layers, \${data.roads.length} road colours, \${data.lines.length} line layers, \${blocks.length} blocks, \${labels.length} labels\`)
`,c=`// Reads OpenStreetMap data and sorts it into the same layers OpenHistoricalMap uses,
// so that tools/fetch-map.js can draw it with the same vintage style.
//
// OpenStreetMap shows places as they are today. To suit an old map style, this leaves
// out driveways, pipelines, shops and houses, and keeps roads, creeks, woods, barns,
// churches, cemeteries, schools and place names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const SERVERS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter']
const ROADS = /^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|track|path)(_link)?$/
const SITES = 'cemetery|farmland|orchard|meadow|forest|recreation_ground'
const PLAY = 'park|nature_reserve|golf_course'
const WATERWAYS = 'river|stream|canal|dam'
const AMENITIES = 'place_of_worship|school|townhall|grave_yard'
const BUILDINGS = 'barn|church|chapel|school|farm_auxiliary|cabin'

const queryFor = ({ south, west, north, east }) => {
  const box = \`(\${[south, west, north, east].map((n) => n.toFixed(5)).join()})\`
  const parts = [
    'way[highway]', 'way[railway~"^(rail|abandoned|disused)$"]', \`way[waterway~"^(\${WATERWAYS})$"]\`,
    'nwr[natural~"^(water|wood|wetland|peak|spring)$"]', \`nwr[landuse~"^(\${SITES})$"]\`, \`nwr[leisure~"^(\${PLAY})$"]\`,
    \`nwr[amenity~"^(\${AMENITIES})$"]\`, \`way[building~"^(\${BUILDINGS})$"]\`, 'nwr[historic][name]',
    'node[place~"^(town|village|hamlet|locality)$"]', 'rel[boundary=administrative][admin_level~"^[678]$"]'
  ]
  return \`[out:json][timeout:90];(\${parts.map((part) => \`\${part}\${box};\`).join('')});out geom;\`
}

// Answers are kept, so trying other settings does not ask the volunteers' server again
const download = async (query, key) => {
  const folder = new URL('../node_modules/.cache/plotter-maps/', import.meta.url)
  const file = new URL(\`\${key}.json\`, folder)
  try {
    const saved = JSON.parse(readFileSync(file, 'utf8'))
    if (saved.query === query) return saved.elements
  } catch { /* Nothing saved yet */ }
  let problem
  for (const server of SERVERS) {
    try {
      const response = await fetch(server, {
        method: 'POST',
        headers: { 'User-Agent': 'plotter-map-tool/1.0' },
        body: new URLSearchParams({ data: query }),
        signal: AbortSignal.timeout(100000)
      })
      if (!response.ok) throw new Error(\`HTTP \${response.status}\`)
      const { elements, remark } = await response.json()
      if (remark) throw new Error(remark)
      mkdirSync(folder, { recursive: true })
      writeFileSync(file, JSON.stringify({ query, elements }))
      return elements
    } catch (error) {
      problem = \`\${server}: \${error.message}\`
    }
  }
  throw new Error(\`Could not download OpenStreetMap data. \${problem}\`)
}

const same = (a, b) => a.lat === b.lat && a.lon === b.lon
// Large areas are stored as separate stretches of edge. Join them into closed rings.
export const joinRings = (parts) => {
  const waiting = parts.map((part) => [...part])
  const rings = []
  while (waiting.length) {
    let ring = waiting.shift()
    while (!same(ring[0], ring.at(-1))) {
      const end = ring.at(-1)
      const next = waiting.findIndex((part) => same(part[0], end) || same(part.at(-1), end))
      if (next < 0) break
      const [part] = waiting.splice(next, 1)
      ring = ring.concat((same(part[0], end) ? part : part.reverse()).slice(1))
    }
    if (ring.length > 3 && same(ring[0], ring.at(-1))) rings.push(ring)
  }
  return rings
}

const areaOf = (ring) => {
  const across = 111320 * Math.cos((ring[0].lat * Math.PI) / 180)
  let sum = 0
  for (let i = 1; i < ring.length; i += 1) {
    const [a, b] = [ring[i - 1], ring[i]]
    sum += (a.lon - ring[0].lon) * (b.lat - ring[0].lat) - (b.lon - ring[0].lon) * (a.lat - ring[0].lat)
  }
  return (sum * across * 110574) / 2
}
const turned = (ring, clockwise) => (areaOf(ring) < 0) === clockwise ? ring : [...ring].reverse()

const POINT = 1
const LINE = 2
const AREA = 3

// Returns { layer name: [{ type, properties, rings }] }, with rings as { lat, lon } points
export const sortElements = (elements) => {
  const layers = {}
  const add = (layer, type, properties, rings) => {
    if (rings.length) (layers[layer] ??= []).push({ type, properties, rings })
  }
  const borders = new Set()
  for (const { type: kind, tags = {}, geometry, members = [], lat, lon, bounds } of elements) {
    const name = tags.name ? { name: tags.name } : {}
    const path = geometry?.filter(Boolean) ?? []
    if (tags.boundary === 'administrative') {
      for (const { ref, geometry: border } of members) {
        // Neighbours share borders. Draw each once.
        if (!border || borders.has(ref)) continue
        borders.add(ref)
        add('land_ohm_lines', LINE, { type: 'administrative', admin_level: Number(tags.admin_level) }, [border.filter(Boolean)])
      }
      continue
    }
    const partsOf = (inner) => members.filter((m) => m.geometry && (m.role === 'inner') === inner).map((m) => m.geometry)
    const outer = kind === 'relation' ? joinRings(partsOf(false)) : joinRings(path.length > 3 && same(path[0], path.at(-1)) ? [path] : [])
    const rings = [...outer.map((ring) => turned(ring, false)), ...joinRings(partsOf(true)).map((ring) => turned(ring, true))]
    const area = Math.abs(rings.reduce((sum, ring) => sum + areaOf(ring), 0))
    const centre = kind === 'node' ? { lat, lon } : bounds &&
      { lat: (bounds.minlat + bounds.maxlat) / 2, lon: (bounds.minlon + bounds.maxlon) / 2 }
    const label = (layer, type, extra = {}) => {
      if (tags.name && centre) add(layer, POINT, { ...name, type, area, ...extra }, [[centre]])
    }

    if (ROADS.test(tags.highway)) add('transport_lines', LINE, { ...name, class: 'highway', type: tags.highway }, [path])
    else if (tags.railway) add('transport_lines', LINE, { class: 'railway', type: tags.railway, usage: tags.usage }, [path])
    else if (tags.waterway) add('water_lines', LINE, { ...name, type: tags.waterway }, [path])
    else if (tags.place) label('place_points_centroids', tags.place)
    else if (tags.natural === 'water') add('water_areas', AREA, { type: 'water', area }, rings)
    else if (tags.natural === 'peak') label('landuse_points_centroids', 'peak')
    else if (tags.natural === 'spring') label('other_points_centroids', 'spring', { class: 'natural' })
    else {
      if (tags.building && kind !== 'node') add('buildings', AREA, { type: tags.building }, rings)
      const use = tags.natural ?? tags.landuse ?? tags.leisure ?? (tags.amenity === 'grave_yard' ? 'cemetery' : undefined)
      if (use) {
        add('landuse_areas', AREA, { type: use, area }, rings)
        label('landuse_points_centroids', use)
      } else if (tags.amenity) label('amenity_points_centroids', tags.amenity)
      else if (tags.historic) label('other_points_centroids', tags.historic, { class: 'historic' })
    }
  }
  return layers
}

export const fetchOsm = async (box, key) => sortElements(await download(queryFor(box), key))
`,h=`// Turns a picture into a tone map: how dark the drawing should be at every spot.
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
  const [, key, value] = flag.match(/^--(\\w+)=(.+)$/) ?? []
  if (!(key in settings)) {
    console.error(\`Did not understand "\${flag}". Settings: \${Object.keys(settings).join(', ')}\`)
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
  const shapes = areas.map((area) => \`<polygon points="\${area.map(([x, y]) => \`\${(x / 100) * width},\${(y / 100) * height}\`).join(' ')}"/>\`)
  const mask = await sharp(Buffer.from(
    \`<svg xmlns="http://www.w3.org/2000/svg" width="\${width}" height="\${height}"><rect width="100%" height="100%" fill="#000"/><g fill="#fff" stroke="#000" stroke-width="\${border}">\${shapes.join('')}</g></svg>\`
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

const file = new URL(\`../src/assets/portraits/\${settings.name}.js\`, import.meta.url)
writeFileSync(file, \`// Made by tools/portrait.js. \${credit}\\nexport default \${JSON.stringify({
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
})}\\n\`)
await sharp(Buffer.from(tones.map((n) => 255 - n)), { raw: { width, height, channels: 1 } }).png()
  .toFile(new URL(\`../src/assets/portraits/\${settings.name}-preview.png\`, import.meta.url).pathname.replace(/^\\/(\\w:)/, '$1'))
console.log(\`Saved src/assets/portraits/\${settings.name}.js (\${width} by \${height}) and a preview picture\`)
`;function s(t){const n={code:"code",h1:"h1",h2:"h2",p:"p",strong:"strong",...o(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Toolkit/6 Maps and portraits"}),`
`,e.jsx(n.h1,{id:"6-maps-and-portraits",children:"6 Maps and portraits"}),`
`,e.jsxs(n.p,{children:["The code behind the ",e.jsx(n.strong,{children:"Tools"})," section. The two files in ",e.jsx(n.code,{children:"tools"})," run on the command line and save data. The two in ",e.jsx(n.code,{children:"src/lib"})," turn that data into lines."]}),`
`,e.jsx(n.h2,{id:"srclibmapjs",children:"src/lib/map.js"}),`
`,e.jsx(a,{code:i,language:"js",dark:!0}),`
`,e.jsx(n.h2,{id:"srclibportraitjs",children:"src/lib/portrait.js"}),`
`,e.jsx(a,{code:l,language:"js",dark:!0}),`
`,e.jsx(n.h2,{id:"toolsfetch-mapjs",children:"tools/fetch-map.js"}),`
`,e.jsx(a,{code:p,language:"js",dark:!0}),`
`,e.jsx(n.h2,{id:"toolsosmjs",children:"tools/osm.js"}),`
`,e.jsx(a,{code:c,language:"js",dark:!0}),`
`,e.jsx(n.h2,{id:"toolsportraitjs",children:"tools/portrait.js"}),`
`,e.jsx(a,{code:h,language:"js",dark:!0})]})}function f(t={}){const{wrapper:n}={...o(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(s,{...t})}):s(t)}export{f as default};
