import { clipLines, pointInPolygon } from './clip.js'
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
        pens[penOf.get(color)].name += `, ${id}`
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

// `colors` is 'original' for the exact colours of the map style, or 'strong'.
// `land` is the gap in mm between the lines that colour all land alike (0 for bare paper).
// `greens` shows woods and parks.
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

// Choose which labels fit without overlapping. `avoid` is given a point and
// the label, and says if that spot must stay clear, such as the dark parts of a face. Returns text labels, a small dot
// for each point of interest, and the box around each label for clearing space.
// `styles` changes one kind of label, such as { poi: { size: 1.4, color: '#6b3f17' } }.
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
